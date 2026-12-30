import 'dotenv/config';
import crypto from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Razorpay from 'razorpay';

const { RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET } = process.env;
const { ADMIN_USERNAME, ADMIN_PASSWORD, ADMIN_SESSION_SECRET } = process.env;

if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) {
  throw new Error('RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET must be set.');
}

const razorpay = new Razorpay({
  key_id: RAZORPAY_KEY_ID,
  key_secret: RAZORPAY_KEY_SECRET,
});
const app = express();
const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const builtIndex = path.join(projectRoot, 'dist', 'index.html');
const bookingsFile = path.join(projectRoot, 'data', 'bookings.json');
const adminSessions = new Map();
const loginAttempts = new Map();
const SESSION_DURATION_MS = 8 * 60 * 60 * 1000;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;

app.use(express.json());

function safeEqual(left, right) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return leftBuffer.length === rightBuffer.length && crypto.timingSafeEqual(leftBuffer, rightBuffer);
}

function getAdminSession(req) {
  const [token, expiry, signature] = req.cookies?.vinod_admin_session?.split('.') ?? [];
  if (!token || !expiry || !signature || !ADMIN_SESSION_SECRET) return null;
  const expiresAt = Number(expiry);
  const expectedSignature = crypto
    .createHmac('sha256', ADMIN_SESSION_SECRET)
    .update(`${token}.${expiresAt}`)
    .digest('hex');
  if (!safeEqual(signature, expectedSignature)) return null;
  const session = token && adminSessions.get(token);
  if (!session) return null;
  if (session.expiresAt !== expiresAt || expiresAt <= Date.now()) {
    adminSessions.delete(token);
    return null;
  }
  return session;
}

async function readBookings() {
  try {
    return JSON.parse(await readFile(bookingsFile, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}

let bookingWrite = Promise.resolve();
function storeBooking(booking) {
  const write = async () => {
    const records = await readBookings();
    const nextRecords = [booking, ...records.filter((record) => record.id !== booking.id)];
    await mkdir(path.dirname(bookingsFile), { recursive: true });
    const temporaryFile = `${bookingsFile}.${crypto.randomUUID()}.tmp`;
    await writeFile(temporaryFile, JSON.stringify(nextRecords, null, 2), 'utf8');
    await rename(temporaryFile, bookingsFile);
  };
  const result = bookingWrite.then(write, write);
  bookingWrite = result.catch(() => {});
  return result;
}

app.use((req, res, next) => {
  const cookies = req.headers.cookie ?? '';
  const sessionCookie = cookies
    .split(';')
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith('vinod_admin_session='));
  req.cookies = sessionCookie
    ? { vinod_admin_session: sessionCookie.slice('vinod_admin_session='.length) }
    : {};
  next();
});

app.post('/api/admin/login', (req, res) => {
  if (
    !ADMIN_USERNAME ||
    !ADMIN_PASSWORD ||
    ADMIN_PASSWORD.length < 12 ||
    !ADMIN_SESSION_SECRET ||
    ADMIN_SESSION_SECRET.length < 32
  ) {
    return res.status(503).json({ error: 'Admin login is not configured on the server.' });
  }

  const ip = req.ip;
  const attempts = loginAttempts.get(ip);
  if (attempts && attempts.count >= 5 && Date.now() - attempts.startedAt < LOGIN_WINDOW_MS) {
    return res.status(429).json({ error: 'Too many login attempts. Please try again later.' });
  }
  if (!attempts || Date.now() - attempts.startedAt >= LOGIN_WINDOW_MS) {
    loginAttempts.set(ip, { count: 0, startedAt: Date.now() });
  }

  const { username, password } = req.body ?? {};
  const usernameMatches =
    typeof username === 'string' && safeEqual(username, ADMIN_USERNAME);
  const passwordMatches =
    typeof password === 'string' && safeEqual(password, ADMIN_PASSWORD);

  if (!usernameMatches || !passwordMatches) {
    const current = loginAttempts.get(ip);
    current.count += 1;
    return res.status(401).json({ error: 'Invalid admin username or password.' });
  }

  loginAttempts.delete(ip);
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = Date.now() + SESSION_DURATION_MS;
  const sessionSignature = crypto
    .createHmac('sha256', ADMIN_SESSION_SECRET)
    .update(`${token}.${expiresAt}`)
    .digest('hex');
  adminSessions.set(token, { expiresAt });
  res.cookie('vinod_admin_session', `${token}.${expiresAt}.${sessionSignature}`, {
    httpOnly: true,
    sameSite: 'strict',
    secure: process.env.NODE_ENV === 'production',
    maxAge: SESSION_DURATION_MS,
    path: '/',
  });
  return res.json({ authenticated: true });
});

app.get('/api/admin/session', (req, res) => {
  return res.json({ authenticated: Boolean(getAdminSession(req)) });
});

app.post('/api/admin/logout', (req, res) => {
  const token = req.cookies?.vinod_admin_session?.split('.')[0];
  if (token) adminSessions.delete(token);
  res.clearCookie('vinod_admin_session', {
    httpOnly: true,
    sameSite: 'strict',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
  });
  return res.json({ authenticated: false });
});

app.get('/api/admin/bookings', async (req, res) => {
  if (!getAdminSession(req)) {
    return res.status(401).json({ error: 'Admin login required.' });
  }
  try {
    await bookingWrite;
    const bookings = await readBookings();
    return res.json({ bookings });
  } catch (error) {
    console.error('Unable to read admin bookings:', error.message);
    return res.status(500).json({ error: 'Unable to load bookings.' });
  }
});

app.post('/api/bookings', async (req, res) => {
  const booking = req.body;
  if (
    !booking ||
    typeof booking.id !== 'string' ||
    !/^[a-zA-Z0-9_-]{1,80}$/.test(booking.id) ||
    typeof booking.userId !== 'string' ||
    !booking.userId ||
    typeof booking.contactName !== 'string' ||
    !booking.contactName.trim() ||
    typeof booking.contactPhone !== 'string' ||
    !booking.contactPhone.trim() ||
    typeof booking.contactEmail !== 'string' ||
    !Number.isFinite(booking.grandTotal) ||
    booking.grandTotal < 0 ||
    !Array.isArray(booking.vehicles) ||
    !['Confirmed', 'Pending Dispatch', 'Completed', 'Cancelled'].includes(booking.status)
  ) {
    return res.status(400).json({ error: 'Invalid booking record.' });
  }
  try {
    await storeBooking(booking);
    return res.status(201).json({ saved: true });
  } catch (error) {
    console.error('Unable to store booking:', error.message);
    return res.status(500).json({ error: 'Unable to save booking to the admin register.' });
  }
});

app.post('/api/create-order', async (req, res) => {
  const { amount, currency = 'INR', receipt } = req.body ?? {};

  if (!Number.isSafeInteger(amount) || amount < 100) {
    return res.status(400).json({ error: 'Amount must be at least 100 paise.' });
  }
  if (currency !== 'INR') {
    return res.status(400).json({ error: 'Only INR payments are supported.' });
  }
  if (
    typeof receipt !== 'string' ||
    receipt.length === 0 ||
    receipt.length > 40 ||
    !/^[a-zA-Z0-9_-]+$/.test(receipt)
  ) {
    return res.status(400).json({ error: 'A valid receipt is required.' });
  }

  try {
    const order = await razorpay.orders.create({ amount, currency, receipt });
    return res.json({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (error) {
    const status = error.statusCode === 401 || error.status === 401 ? 401 : 500;
    console.error('Razorpay order creation failed:', error.message);
    return res.status(status).json({
      error: status === 401 ? 'Razorpay authentication failed.' : 'Unable to create payment order.',
    });
  }
});

app.post('/api/verify-payment', (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body ?? {};

  if (
    typeof razorpay_order_id !== 'string' ||
    !razorpay_order_id ||
    typeof razorpay_payment_id !== 'string' ||
    !razorpay_payment_id ||
    typeof razorpay_signature !== 'string' ||
    !/^[a-f0-9]{64}$/i.test(razorpay_signature)
  ) {
    return res.status(400).json({ error: 'Payment verification fields are missing or invalid.' });
  }

  const expectedSignature = crypto
    .createHmac('sha256', RAZORPAY_KEY_SECRET)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest();
  const suppliedSignature = Buffer.from(razorpay_signature, 'hex');

  if (
    suppliedSignature.length !== expectedSignature.length ||
    !crypto.timingSafeEqual(expectedSignature, suppliedSignature)
  ) {
    return res.status(400).json({ error: 'Payment signature verification failed.' });
  }

  return res.json({ verified: true });
});

if (existsSync(builtIndex)) {
  app.use(express.static(path.dirname(builtIndex)));
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api/')) return next();
    return res.sendFile(builtIndex);
  });
}

const port = Number(process.env.PORT) || 3001;
app.listen(port, () => {
  console.log(`Razorpay API listening on http://localhost:${port}`);
});
