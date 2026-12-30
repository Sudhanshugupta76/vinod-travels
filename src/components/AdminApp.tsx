import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  CalendarDays,
  CarFront,
  CircleDollarSign,
  LoaderCircle,
  LogOut,
  Search,
  ShieldCheck,
  UsersRound,
} from 'lucide-react';
import { BookingRecord } from '../types';
import { formatDisplayDate, formatINR } from '../utils/storage';

type AuthState = 'loading' | 'guest' | 'authenticated';

export function AdminApp() {
  const [authState, setAuthState] = useState<AuthState>('loading');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/session')
      .then(async (response) => {
        if (!response.ok) throw new Error('Unable to check admin session.');
        return (await response.json()) as { authenticated: boolean };
      })
      .then(({ authenticated }) => {
        if (active) setAuthState(authenticated ? 'authenticated' : 'guest');
      })
      .catch(() => {
        if (active) {
          setError('Could not connect to the admin service. Please try again.');
          setAuthState('guest');
        }
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (authState !== 'authenticated') return;
    let active = true;
    fetch('/api/admin/bookings')
      .then(async (response) => {
        const result = (await response.json()) as {
          bookings?: BookingRecord[];
          error?: string;
        };
        if (!response.ok) throw new Error(result.error || 'Unable to load bookings.');
        return result.bookings ?? [];
      })
      .then((records) => {
        if (active) setBookings(records);
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(
            loadError instanceof Error ? loadError.message : 'Unable to load bookings.'
          );
        }
      });
    return () => {
      active = false;
    };
  }, [authState]);

  const filteredBookings = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return bookings;
    return bookings.filter((booking) =>
      [
        booking.id,
        booking.contactName,
        booking.contactPhone,
        booking.contactEmail,
        booking.pickupLocation,
        booking.tripType,
        booking.status,
      ]
        .join(' ')
        .toLowerCase()
        .includes(query)
    );
  }, [bookings, search]);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error || 'Admin sign-in failed.');
      setPassword('');
      setAuthState('authenticated');
    } catch (loginError) {
      setError(
        loginError instanceof Error ? loginError.message : 'Admin sign-in failed.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    setBookings([]);
    setAuthState('guest');
  };

  if (authState === 'loading') {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#f5f7fb] text-slate-600">
        <LoaderCircle className="w-5 h-5 animate-spin mr-2" />
        Checking admin session...
      </main>
    );
  }

  if (authState === 'guest') {
    return (
      <main className="min-h-screen bg-[#f5f7fb] flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-[420px] rounded-[26px] bg-white border border-slate-200 shadow-xl shadow-slate-900/5 p-7 sm:p-9">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <p className="mt-6 text-xs uppercase tracking-[0.18em] font-bold text-blue-600">
            Vinod Travels
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Admin sign in
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Sign in to view customer bookings and contact details.
          </p>
          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <label className="block text-sm font-semibold text-slate-700">
              Username
              <input
                autoComplete="username"
                required
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                className="mt-1.5 w-full h-11 rounded-xl border border-slate-200 px-3.5 text-sm font-normal outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </label>
            <label className="block text-sm font-semibold text-slate-700">
              Password
              <input
                autoComplete="current-password"
                required
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-1.5 w-full h-11 rounded-xl border border-slate-200 px-3.5 text-sm font-normal outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </label>
            {error && (
              <p role="alert" className="rounded-xl bg-red-50 px-3.5 py-3 text-sm text-red-700">
                {error}
              </p>
            )}
            <button
              disabled={isSubmitting}
              className="w-full h-11 rounded-xl bg-slate-900 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
            >
              {isSubmitting ? 'Signing in...' : 'Sign in securely'}
            </button>
          </form>
          <a href="/" className="mt-5 inline-block text-sm font-medium text-slate-500 hover:text-slate-900">
            Return to website
          </a>
        </div>
      </main>
    );
  }

  const totalCars = bookings.reduce((sum, booking) => sum + booking.totalCars, 0);
  const totalValue = bookings.reduce((sum, booking) => sum + booking.grandTotal, 0);

  return (
    <main className="min-h-screen bg-[#f5f7fb] text-slate-900">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-7 h-[76px] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold leading-tight">Vinod Travels</p>
              <p className="text-xs text-slate-500 mt-0.5">Admin dashboard</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <LogOut className="w-4 h-4" />
            Sign out
          </button>
        </div>
      </header>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-7 py-8 sm:py-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] font-bold text-blue-600">
              Operations
            </p>
            <h1 className="mt-1 text-3xl sm:text-4xl font-bold tracking-tight">
              Customer bookings
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Review booking details and contact customers.
            </p>
          </div>
          <div className="text-sm text-slate-500">
            {bookings.length} {bookings.length === 1 ? 'booking' : 'bookings'}
          </div>
        </div>

        {error && (
          <p role="alert" className="mb-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7">
          <SummaryCard icon={<UsersRound />} label="Bookings" value={String(bookings.length)} />
          <SummaryCard icon={<CarFront />} label="Vehicles booked" value={String(totalCars)} />
          <SummaryCard icon={<CircleDollarSign />} label="Estimated booking value" value={formatINR(totalValue)} />
        </div>

        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-bold text-lg">All bookings</h2>
              <p className="mt-1 text-xs text-slate-500">Search by customer, phone, booking ID, or location.</p>
            </div>
            <label className="relative w-full sm:max-w-[350px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search bookings..."
                className="w-full h-10 pl-9 pr-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-blue-500"
              />
            </label>
          </div>
          {filteredBookings.length === 0 ? (
            <div className="py-16 px-5 text-center">
              <CalendarDays className="w-8 h-8 mx-auto text-slate-300" />
              <p className="mt-3 font-semibold text-slate-700">
                {bookings.length ? 'No matching bookings' : 'No bookings yet'}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                {bookings.length
                  ? 'Try another search term.'
                  : 'New customer bookings will appear here.'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1050px] text-left text-sm">
                <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Booking</th>
                    <th className="px-5 py-3 font-semibold">Customer</th>
                    <th className="px-5 py-3 font-semibold">Trip</th>
                    <th className="px-5 py-3 font-semibold">Pickup</th>
                    <th className="px-5 py-3 font-semibold">Fleet</th>
                    <th className="px-5 py-3 font-semibold">Total</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredBookings.map((booking) => (
                    <tr key={booking.id} className="align-top hover:bg-slate-50/70">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-900">{booking.id}</p>
                        <p className="mt-1 text-xs text-slate-500">
                          {formatDisplayDate(booking.createdAt.slice(0, 10))}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-800">{booking.contactName}</p>
                        <a className="block mt-1 text-xs text-blue-700 hover:underline" href={`tel:${booking.contactPhone}`}>
                          {booking.contactPhone}
                        </a>
                        <a className="block mt-1 text-xs text-slate-500 hover:underline" href={`mailto:${booking.contactEmail}`}>
                          {booking.contactEmail || 'No email'}
                        </a>
                      </td>
                      <td className="px-5 py-4 capitalize">
                        <p>{booking.tripType}</p>
                        <p className="mt-1 text-xs text-slate-500">{booking.paymentMode}</p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="max-w-[190px] truncate" title={booking.pickupLocation}>
                          {booking.pickupLocation}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {formatDisplayDate(booking.pickupDate)} · {booking.pickupTime}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-semibold">{booking.totalCars} cars</p>
                        <p className="mt-1 text-xs text-slate-500">
                          {booking.vehicles.map((vehicle) => `${vehicle.quantity}× ${vehicle.vehicleName}`).join(', ')}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-semibold">{formatINR(booking.grandTotal)}</p>
                        <p className="mt-1 text-xs text-slate-500">
                          Advance: {formatINR(booking.advancePaid)}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
                          {booking.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function SummaryCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <span className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center [&>svg]:w-4 [&>svg]:h-4">
          {icon}
        </span>
      </div>
      <p className="mt-4 text-2xl font-bold tracking-tight text-slate-900">{value}</p>
    </div>
  );
}
