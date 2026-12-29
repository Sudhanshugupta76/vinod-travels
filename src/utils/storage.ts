import { BookingRecord, UserAccount } from '../types';

const USERS_KEY = 'vinod_travels_users_v1';
const CURRENT_USER_KEY = 'vinod_travels_current_user_v1';
const BOOKINGS_KEY = 'vinod_travels_bookings_v1';

export const DEMO_USER: UserAccount = {
  id: 'usr_demo_01',
  name: 'Vikram Sharma',
  phone: '9876543210',
  email: 'vikram@example.com',
  city: 'Jaipur / Local Area',
  password: 'password123',
  joinedAt: '2026-10-12T09:00:00.000Z',
};

const SEED_BOOKINGS: BookingRecord[] = [
  {
    id: 'VT-2026-8412',
    userId: 'usr_demo_01',
    createdAt: '2026-12-20T14:25:00.000Z',
    status: 'Confirmed',
    tripType: 'wedding',
    pickupLocation: 'Royal Heritage Banquet Gate 2',
    dropLocation: 'Grand Palace Lawn & Hotel Return',
    pickupDate: '2027-01-18',
    returnDate: '2027-01-19',
    pickupTime: '17:00',
    days: 2,
    estimatedKm: 120,
    totalCars: 10,
    vehicles: [
      {
        vehicleId: 'ertiga-pearl-white',
        vehicleName: 'Maruti Suzuki Ertiga',
        brand: 'Maruti Suzuki',
        image: '/images/ertiga.jpg',
        quantity: 7,
        unitPricePerDay: 3000,
        decor: 'minimal',
        decorCostPerCar: 600,
        subtotal: 46200,
      },
      {
        vehicleId: 'innova-crysta',
        vehicleName: 'Toyota Innova Crysta',
        brand: 'Toyota',
        image: '/images/innova-crysta.jpg',
        quantity: 2,
        unitPricePerDay: 4400,
        decor: 'minimal',
        decorCostPerCar: 600,
        subtotal: 18800,
      },
      {
        vehicleId: 'mahindra-scorpio-n',
        vehicleName: 'Mahindra Scorpio-N',
        brand: 'Mahindra',
        image: '/images/scorpio-n.jpg',
        quantity: 1,
        unitPricePerDay: 4800,
        decor: 'floral_vip',
        decorCostPerCar: 2200,
        subtotal: 11800,
      },
    ],
    baseTotal: 69200,
    decorTotal: 7600,
    driverAllowance: 6000,
    bulkDiscountPercent: 10,
    bulkDiscountAmount: 7680,
    grandTotal: 75120,
    paymentMode: 'Pay Advance (20%)',
    advancePaid: 15024,
    contactName: 'Vikram Sharma',
    contactPhone: '9876543210',
    contactEmail: 'vikram@example.com',
    eventNotes: 'White color matching Ertigas requested for baraat procession.',
  },
  {
    id: 'VT-2026-7904',
    userId: 'usr_demo_01',
    createdAt: '2026-11-05T11:10:00.000Z',
    status: 'Completed',
    tripType: 'party',
    pickupLocation: 'City Center Residence',
    dropLocation: 'Club Pavilion & Return',
    pickupDate: '2026-11-14',
    returnDate: '2026-11-14',
    pickupTime: '19:30',
    days: 1,
    estimatedKm: 60,
    totalCars: 3,
    vehicles: [
      {
        vehicleId: 'ertiga-pearl-white',
        vehicleName: 'Maruti Suzuki Ertiga',
        brand: 'Maruti Suzuki',
        image: '/images/ertiga.jpg',
        quantity: 2,
        unitPricePerDay: 2400,
        decor: 'none',
        decorCostPerCar: 0,
        subtotal: 4800,
      },
      {
        vehicleId: 'mahindra-scorpio-n',
        vehicleName: 'Mahindra Scorpio-N',
        brand: 'Mahindra',
        image: '/images/scorpio-n.jpg',
        quantity: 1,
        unitPricePerDay: 3900,
        decor: 'none',
        decorCostPerCar: 0,
        subtotal: 3900,
      },
    ],
    baseTotal: 8700,
    decorTotal: 0,
    driverAllowance: 900,
    bulkDiscountPercent: 0,
    bulkDiscountAmount: 0,
    grandTotal: 9600,
    paymentMode: 'Pay at Pickup',
    advancePaid: 0,
    contactName: 'Vikram Sharma',
    contactPhone: '9876543210',
    contactEmail: 'vikram@example.com',
    eventNotes: 'Late night return around 1:30 AM.',
  },
];

export function loadUsers(): UserAccount[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) {
      localStorage.setItem(USERS_KEY, JSON.stringify([DEMO_USER]));
      return [DEMO_USER];
    }
    const parsed = JSON.parse(raw) as UserAccount[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [DEMO_USER];
  } catch {
    return [DEMO_USER];
  }
}

export function saveUsers(users: UserAccount[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function loadCurrentUser(): UserAccount | null {
  try {
    const raw = localStorage.getItem(CURRENT_USER_KEY);
    return raw ? (JSON.parse(raw) as UserAccount) : null;
  } catch {
    return null;
  }
}

export function saveCurrentUser(user: UserAccount | null): void {
  if (!user) {
    localStorage.removeItem(CURRENT_USER_KEY);
  } else {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  }
}

export function loadBookings(): BookingRecord[] {
  try {
    const raw = localStorage.getItem(BOOKINGS_KEY);
    if (!raw) {
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(SEED_BOOKINGS));
      return SEED_BOOKINGS;
    }
    const parsed = JSON.parse(raw) as BookingRecord[];
    return Array.isArray(parsed) ? parsed : SEED_BOOKINGS;
  } catch {
    return SEED_BOOKINGS;
  }
}

export function saveBookings(bookings: BookingRecord[]): void {
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function calcDaysBetween(start: string, end: string): number {
  if (!start || !end) return 1;
  const s = new Date(start + 'T00:00:00');
  const e = new Date(end + 'T00:00:00');
  const diff = Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(1, diff + 1);
}

export function generateBookingId(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `VT-2026-${num}`;
}

export function formatDisplayDate(dateStr: string): string {
  if (!dateStr) return '—';
  const d = new Date(dateStr + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
