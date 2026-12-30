# Vinod Travels — Car & Bulk Wedding Fleet Booking Website

A modern, minimalist car booking web app built for **Vinod Travels**, specializing in **Maruti Suzuki Ertiga** and multi-car fleet bookings (up to **30 cars** in a single booking) for weddings, baraat, parties, airport transfers, local rentals, and outstation trips.

## Key Features

- **Ertiga-First Multi-Car Fleet Builder**: Mix Maruti Suzuki Ertiga with Ertiga Tour M (CNG), Toyota Innova Crysta, Maruti Suzuki Dzire, Mahindra Scorpio-N, and Force Tempo Traveller (17-S) — up to **30 cars** per booking.
- **Automatic Bulk Discounts**:
  - `5–9 cars`: **5% off**
  - `10–19 cars`: **10% off**
  - `20–30 cars`: **15% off**
- **Wedding & Party Packages**: One-click pre-built convoys (*Grand Shadi Convoy – 30 Cars*, *Ertiga Baraat Pack – 12 Cars*, *Party & Reception Set – 6 Cars*).
- **Self-Booking Checkout**: Pick trip type, pickup/drop venue, dates, time, per-car wedding decoration (*Standard Clean*, *Minimal Ribbon*, *VIP Floral Decor*), and payment mode with live fare calculation.
- **User Login & My Bookings**: Client-side authentication with demo account (`vikram@example.com` / `password123`), booking history, status filters, printable invoice view, one-click rebook, and cancellation.

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS
- Lucide React Icons

## Getting Started

```bash
npm install
npm run dev
```

The development command starts both the Vite app (`http://localhost:5173`) and
the Razorpay API (`http://localhost:3001`). Copy `.env.example` to `.env` and set
your Razorpay test credentials before starting the app. `.env` is ignored by
Git; only `VITE_RAZORPAY_KEY_ID` is available to the browser, never the key
secret.

Build and run the production app and API on the same origin:

```bash
npm run build
npm start
```

The API creates an order for the selected 20% advance and only saves the
booking after the payment signature is verified. Customer accounts and their
booking views persist in browser `localStorage`; a copy of each newly placed
booking is also stored on the server for the admin dashboard.

## Admin dashboard

Set `ADMIN_USERNAME`, `ADMIN_PASSWORD`, and a unique `ADMIN_SESSION_SECRET`
(at least 32 random characters) in `.env` or your hosting environment. Open
`/admin/login` to sign in; `/admin` shows bookings submitted after the shared
server-side booking register was added. The admin session uses an HttpOnly,
SameSite cookie and expires after eight hours. Booking records are stored in
`data/bookings.json`, which is ignored by Git; production hosting must provide
persistent storage for that file. Existing bookings in users' browser
`localStorage` are not automatically uploaded to the server.
