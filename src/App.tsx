import React, { useMemo, useState, useEffect } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  MessageCircle,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import {
  BUSINESS_CONTACT,
  CATEGORIES,
  DECOR_PRICING,
  getBulkDiscountPercent,
  MAX_TOTAL_CARS,
  VEHICLES,
} from './data/fleetData';
import { TEXT, useLanguage } from './i18n/LanguageContext';
import {
  AuthModalMode,
  BookingDetails,
  BookingRecord,
  DecorOption,
  EventPackage,
  FleetSelectionItem,
  UserAccount,
  Vehicle,
  VehicleCategory,
} from './types';
import {
  calcDaysBetween,
  DEMO_USER,
  formatDisplayDate,
  formatINR,
  generateBookingId,
  loadBookings,
  loadCurrentUser,
  loadUsers,
  saveBookings,
  saveCurrentUser,
  saveUsers,
} from './utils/storage';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { VehicleCard } from './components/VehicleCard';
import { VehicleDetailModal } from './components/VehicleDetailModal';
import { FleetDrawer } from './components/FleetDrawer';
import { AuthModal } from './components/AuthModal';
import { MyBookingsModal } from './components/MyBookingsModal';
import { PackagesSection } from './components/PackagesSection';
import { InfoSections } from './components/InfoSections';

interface RazorpayPaymentResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

let razorpayScriptPromise: Promise<void> | null = null;

function loadRazorpayCheckout(): Promise<void> {
  if (window.Razorpay) return Promise.resolve();
  if (razorpayScriptPromise) return razorpayScriptPromise;

  razorpayScriptPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => {
      if (window.Razorpay) {
        resolve();
      } else {
        script.remove();
        reject(new Error('Razorpay checkout could not be initialized.'));
      }
    };
    script.onerror = () => {
      script.remove();
      reject(new Error('Unable to load secure payment checkout. Check your connection and try again.'));
    };
    document.head.appendChild(script);
  }).catch((error: unknown) => {
    razorpayScriptPromise = null;
    throw error;
  });

  return razorpayScriptPromise;
}

interface RazorpayCheckoutOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: { name: string; email: string; contact: string };
  theme: { color: string };
  handler: (response: RazorpayPaymentResponse) => void;
  modal: { ondismiss: () => void };
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayCheckoutOptions) => {
      open: () => void;
      on: (
        event: 'payment.failed',
        handler: (response: { error?: { description?: string } }) => void
      ) => void;
    };
  }
}

function getTodayISO(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

export function App() {
  const { lang } = useLanguage();
  const t = TEXT[lang];
  // User & Bookings state (persisted in localStorage)
  const [users, setUsers] = useState<UserAccount[]>(() => loadUsers());
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() =>
    loadCurrentUser()
  );
  const [bookings, setBookings] = useState<BookingRecord[]>(() => loadBookings());

  // Catalog filters
  const [activeCategory, setActiveCategory] = useState<VehicleCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price_asc' | 'seats_desc'>('featured');

  // Fleet selection (mix up to 30 cars)
  const [fleetItems, setFleetItems] = useState<FleetSelectionItem[]>([]);

  // Booking details state
  const [bookingDetails, setBookingDetails] = useState<BookingDetails>(() => {
    const u = loadCurrentUser();
    return {
      tripType: 'wedding',
      pickupLocation: '',
      dropLocation: '',
      pickupDate: getTodayISO(2),
      returnDate: getTodayISO(2),
      pickupTime: '17:00',
      estimatedKm: 120,
      withDriver: true,
      eventNotes: '',
      contactName: u?.name || '',
      contactPhone: u?.phone || '',
      contactEmail: u?.email || '',
    };
  });

  // Modals / Drawers
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthModalMode>('login');
  const [isMyBookingsOpen, setIsMyBookingsOpen] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  // Toast feedback
  const [toast, setToast] = useState<{ text: string; tone?: 'dark' | 'blue' } | null>(null);
  const showToast = (text: string, tone: 'dark' | 'blue' = 'dark') => {
    setToast({ text, tone });
  };
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  // Derived totals
  const totalCars = useMemo(
    () => fleetItems.reduce((sum, item) => sum + item.quantity, 0),
    [fleetItems]
  );
  const remainingSlots = MAX_TOTAL_CARS - totalCars;
  const days = calcDaysBetween(bookingDetails.pickupDate, bookingDetails.returnDate);
  const bulkDiscountPercent = getBulkDiscountPercent(totalCars);

  const estimatedGrandTotal = useMemo(() => {
    const isWedding = bookingDetails.tripType === 'wedding';
    let base = 0;
    let decor = 0;
    fleetItems.forEach((item) => {
      const v = VEHICLES.find((veh) => veh.id === item.vehicleId);
      if (!v) return;
      const rate = isWedding ? v.weddingPackageRate : v.pricePerDay;
      base += rate * item.quantity * days;
      decor += DECOR_PRICING[item.decor].price * item.quantity;
    });
    const subtotal = base + decor;
    const discount = Math.round((subtotal * bulkDiscountPercent) / 100);
    const driver = totalCars * 300 * days;
    return subtotal - discount + driver;
  }, [fleetItems, bookingDetails.tripType, days, bulkDiscountPercent, totalCars]);

  const userBookingsCount = useMemo(
    () => (currentUser ? bookings.filter((b) => b.userId === currentUser.id).length : 0),
    [bookings, currentUser]
  );

  // Filtered vehicles
  const filteredVehicles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = VEHICLES.filter((v) => {
      const matchesCategory =
        activeCategory === 'all' || v.category.includes(activeCategory);
      const matchesSearch =
        !q ||
        v.name.toLowerCase().includes(q) ||
        v.brand.toLowerCase().includes(q) ||
        v.fuel.toLowerCase().includes(q) ||
        v.colorName.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
    if (sortBy === 'price_asc') {
      list = [...list].sort((a, b) => a.pricePerDay - b.pricePerDay);
    } else if (sortBy === 'seats_desc') {
      list = [...list].sort((a, b) => b.seats - a.seats);
    }
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  // Fleet Mutation Handlers (enforcing max 30 total cars & per-model inventory)
  const getQty = (vehicleId: string) =>
    fleetItems.find((i) => i.vehicleId === vehicleId)?.quantity || 0;

  const getDecor = (vehicleId: string): DecorOption =>
    fleetItems.find((i) => i.vehicleId === vehicleId)?.decor || 'none';

  const setVehicleQuantity = (vehicleId: string, nextQty: number) => {
    const vehicle = VEHICLES.find((v) => v.id === vehicleId);
    if (!vehicle) return;

    setFleetItems((prev) => {
      const current = prev.find((i) => i.vehicleId === vehicleId);
      const currentQty = current?.quantity || 0;
      const otherTotal = prev
        .filter((i) => i.vehicleId !== vehicleId)
        .reduce((s, i) => s + i.quantity, 0);

      const cappedMax = Math.min(vehicle.availableUnits, MAX_TOTAL_CARS - otherTotal);
      const clamped = Math.max(0, Math.min(nextQty, cappedMax));

      if (nextQty > cappedMax) {
        if (otherTotal + nextQty > MAX_TOTAL_CARS) {
          showToast(`Maximum ${MAX_TOTAL_CARS} cars allowed per booking.`, 'blue');
        } else {
          showToast(`Only ${vehicle.availableUnits} ${vehicle.name} units ready.`, 'dark');
        }
      } else if (clamped > currentQty && currentQty === 0) {
        showToast(`Added ${vehicle.name} to your fleet.`, 'dark');
      }

      if (clamped === 0) {
        return prev.filter((i) => i.vehicleId !== vehicleId);
      }
      if (current) {
        return prev.map((i) =>
          i.vehicleId === vehicleId ? { ...i, quantity: clamped } : i
        );
      }
      return [...prev, { vehicleId, quantity: clamped, decor: 'none' }];
    });
  };

  const setVehicleDecor = (vehicleId: string, decor: DecorOption) => {
    setFleetItems((prev) => {
      const exists = prev.find((i) => i.vehicleId === vehicleId);
      if (exists) {
        return prev.map((i) => (i.vehicleId === vehicleId ? { ...i, decor } : i));
      }
      if (remainingSlots <= 0) {
        showToast(`Fleet limit of ${MAX_TOTAL_CARS} cars reached.`, 'blue');
        return prev;
      }
      return [...prev, { vehicleId, quantity: 1, decor }];
    });
  };

  const handleLoadPackage = (pkg: EventPackage) => {
    setFleetItems(pkg.items.map((i) => ({ ...i })));
    setBookingDetails((prev) => ({
      ...prev,
      tripType: pkg.id === 'party-night-6' ? 'party' : 'wedding',
    }));
    showToast(`Loaded "${pkg.title}" (${pkg.totalCars} cars) into your Fleet Cart.`, 'blue');
    setIsCartOpen(true);
  };

  // Auth Handlers
  const syncUserToContact = (user: UserAccount) => {
    setBookingDetails((prev) => ({
      ...prev,
      contactName: prev.contactName || user.name,
      contactPhone: prev.contactPhone || user.phone,
      contactEmail: prev.contactEmail || user.email,
    }));
  };

  const handleLogin = (email: string, password: string): string | null => {
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) {
      return 'Invalid email or password. Try the demo account button above.';
    }
    setCurrentUser(found);
    saveCurrentUser(found);
    syncUserToContact(found);
    setIsAuthOpen(false);
    showToast(`Welcome back, ${found.name.split(' ')[0]}!`, 'blue');
    return null;
  };

  const handleSignup = (payload: Omit<UserAccount, 'id' | 'joinedAt'>): string | null => {
    const exists = users.some(
      (u) => u.email.toLowerCase() === payload.email.toLowerCase()
    );
    if (exists) {
      return 'An account with this email already exists. Please log in instead.';
    }
    const newUser: UserAccount = {
      ...payload,
      id: `usr_${Date.now()}`,
      joinedAt: new Date().toISOString(),
    };
    const nextUsers = [newUser, ...users];
    setUsers(nextUsers);
    saveUsers(nextUsers);
    setCurrentUser(newUser);
    saveCurrentUser(newUser);
    syncUserToContact(newUser);
    setIsAuthOpen(false);
    showToast(`Account created! Welcome, ${newUser.name.split(' ')[0]}.`, 'blue');
    return null;
  };

  const handleQuickDemoLogin = () => {
    setCurrentUser(DEMO_USER);
    saveCurrentUser(DEMO_USER);
    syncUserToContact(DEMO_USER);
    setIsAuthOpen(false);
    showToast('Signed in to demo account (2 sample bookings loaded).', 'blue');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    saveCurrentUser(null);
    setIsMyBookingsOpen(false);
    showToast('You have been logged out.');
  };

  // Submit Booking Handler
  const handleSubmitBooking = async (
    paymentMode: 'Pay Advance (20%)' | 'Pay at Pickup' | 'UPI / Bank Invoice'
  ): Promise<boolean> => {
    if (!currentUser) {
      setAuthMode('login');
      setIsAuthOpen(true);
      return false;
    }

    const isWedding = bookingDetails.tripType === 'wedding';
    const snapshots = fleetItems
      .map((item) => {
        const v = VEHICLES.find((veh) => veh.id === item.vehicleId);
        if (!v) return null;
        const unitPricePerDay = isWedding ? v.weddingPackageRate : v.pricePerDay;
        const decorCostPerCar = DECOR_PRICING[item.decor].price;
        const subtotal =
          unitPricePerDay * item.quantity * days + decorCostPerCar * item.quantity;
        return {
          vehicleId: v.id,
          vehicleName: v.name,
          brand: v.brand,
          image: v.image,
          quantity: item.quantity,
          unitPricePerDay,
          decor: item.decor,
          decorCostPerCar,
          subtotal,
        };
      })
      .filter(Boolean) as BookingRecord['vehicles'];

    const baseTotal = snapshots.reduce(
      (sum, v) => sum + v.unitPricePerDay * v.quantity * days,
      0
    );
    const decorTotal = snapshots.reduce(
      (sum, v) => sum + v.decorCostPerCar * v.quantity,
      0
    );
    const driverAllowance = totalCars * 300 * days;
    const subtotalBeforeDiscount = baseTotal + decorTotal;
    const discountPct = getBulkDiscountPercent(totalCars);
    const bulkDiscountAmount = Math.round((subtotalBeforeDiscount * discountPct) / 100);
    const grandTotal = subtotalBeforeDiscount - bulkDiscountAmount + driverAllowance;

    const newBooking: BookingRecord = {
      id: generateBookingId(),
      userId: currentUser.id,
      createdAt: new Date().toISOString(),
      status: 'Confirmed',
      tripType: bookingDetails.tripType,
      pickupLocation: bookingDetails.pickupLocation.trim(),
      dropLocation: bookingDetails.dropLocation.trim() || 'As per event schedule',
      pickupDate: bookingDetails.pickupDate,
      returnDate: bookingDetails.returnDate,
      pickupTime: bookingDetails.pickupTime,
      days,
      estimatedKm: bookingDetails.estimatedKm,
      totalCars,
      vehicles: snapshots,
      baseTotal,
      decorTotal,
      driverAllowance,
      bulkDiscountPercent: discountPct,
      bulkDiscountAmount,
      grandTotal,
      paymentMode,
      advancePaid:
        paymentMode === 'Pay Advance (20%)' ? Math.round(grandTotal * 0.2) : 0,
      contactName: bookingDetails.contactName.trim(),
      contactPhone: bookingDetails.contactPhone.trim(),
      contactEmail: bookingDetails.contactEmail.trim() || currentUser.email,
      eventNotes: bookingDetails.eventNotes.trim(),
    };

    const saveBooking = async () => {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBooking),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(result.error || 'Unable to save booking to the admin register.');
      }

      const nextBookings = [newBooking, ...bookings];
      setBookings(nextBookings);
      saveBookings(nextBookings);
      setFleetItems([]);
      setIsCartOpen(false);
      setConfirmedBooking(newBooking);
    };

    if (paymentMode !== 'Pay Advance (20%)') {
      try {
        await saveBooking();
        return true;
      } catch (error) {
        showToast(
          error instanceof Error ? error.message : 'Unable to save this booking.'
        );
        return false;
      }
    }

    const razorpayKey = (
      import.meta as ImportMeta & { env: { VITE_RAZORPAY_KEY_ID?: string } }
    ).env.VITE_RAZORPAY_KEY_ID;

    if (!razorpayKey) {
      showToast('Online checkout is not configured. Please contact Vinod Travels.');
      return false;
    }

    try {
      await loadRazorpayCheckout();
      const RazorpayCheckout = window.Razorpay;
      if (!RazorpayCheckout) {
        throw new Error('Razorpay checkout could not be initialized. Please try again.');
      }

      const orderResponse = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: newBooking.advancePaid * 100,
          currency: 'INR',
          receipt: newBooking.id,
        }),
      });
      const orderData = (await orderResponse.json()) as {
        order_id?: string;
        amount?: number;
        currency?: string;
        error?: string;
      };

      if (!orderResponse.ok || !orderData.order_id || !orderData.amount || !orderData.currency) {
        throw new Error(orderData.error || 'Could not start the payment. Please try again.');
      }

      return await new Promise<boolean>((resolve) => {
        let settled = false;
        const finish = (success: boolean) => {
          if (settled) return;
          settled = true;
          resolve(success);
        };
        const checkout = new RazorpayCheckout({
          key: razorpayKey,
          amount: orderData.amount!,
          currency: orderData.currency!,
          name: 'Vinod Travels',
          description: `Booking advance for ${newBooking.id}`,
          order_id: orderData.order_id!,
          prefill: {
            name: newBooking.contactName,
            email: newBooking.contactEmail,
            contact: newBooking.contactPhone,
          },
          theme: { color: '#2563eb' },
          handler: async (payment) => {
            try {
              const verifyResponse = await fetch('/api/verify-payment', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payment),
              });
              const verifyData = (await verifyResponse.json()) as {
                verified?: boolean;
                error?: string;
              };

              if (!verifyResponse.ok || !verifyData.verified) {
                throw new Error(verifyData.error || 'Payment verification failed.');
              }

              await saveBooking();
              finish(true);
            } catch (error) {
              showToast(
                error instanceof Error
                  ? `Payment was received, but the booking could not be saved: ${error.message}`
                  : 'Payment verification failed.'
              );
              finish(false);
            }
          },
          modal: {
            ondismiss: () => {
              showToast('Payment cancelled. Your booking has not been saved.');
              finish(false);
            },
          },
        });

        checkout.on('payment.failed', (paymentFailure) => {
          showToast(
            paymentFailure.error?.description || 'Payment failed. Please try again.'
          );
          finish(false);
        });
        checkout.open();
      });
    } catch (error) {
      showToast(
        error instanceof Error ? error.message : 'Unable to start checkout. Please try again.'
      );
      return false;
    }
  };

  const handleCancelBooking = (bookingId: string) => {
    const next = bookings.map((b) =>
      b.id === bookingId ? { ...b, status: 'Cancelled' as const } : b
    );
    setBookings(next);
    saveBookings(next);
    showToast(`Booking ${bookingId} cancelled.`);
  };

  const handleRebook = (booking: BookingRecord) => {
    const nextFleet: FleetSelectionItem[] = booking.vehicles.map((v) => ({
      vehicleId: v.vehicleId,
      quantity: v.quantity,
      decor: v.decor,
    }));
    setFleetItems(nextFleet);
    setBookingDetails((prev) => ({
      ...prev,
      tripType: booking.tripType,
      pickupLocation: booking.pickupLocation,
      dropLocation: booking.dropLocation,
    }));
    setIsMyBookingsOpen(false);
    setIsCartOpen(true);
    showToast(`Reloaded ${booking.totalCars} cars into your Fleet Cart.`, 'blue');
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Floating Mobbin-style Pill Navbar */}
      <Navbar
        totalCars={totalCars}
        currentUser={currentUser}
        bookingsCount={userBookingsCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAuth={(mode) => {
          setAuthMode(mode);
          setIsAuthOpen(true);
        }}
        onOpenMyBookings={() => setIsMyBookingsOpen(true)}
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <main>
        <Hero
          bookingDetails={bookingDetails}
          onChangeDetails={(partial) =>
            setBookingDetails((prev) => ({ ...prev, ...partial }))
          }
          onExploreFleet={() => scrollTo('fleet')}
          onScrollPackages={() => scrollTo('packages')}
          onQuickAddErtiga={() => {
            setVehicleQuantity('ertiga-pearl-white', getQty('ertiga-pearl-white') + 1);
            scrollTo('fleet');
          }}
        />

        {/* Fleet Gallery Section (Mobbin-style Filterable Grid) */}
        <section id="fleet" className="py-12 sm:py-16 px-4 sm:px-6">
          <div className="mx-auto max-w-[1200px]">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <h2 className="font-display font-bold text-[32px] sm:text-[42px] leading-[1.08] text-ink">
                  {t.fleet.heading}
                </h2>
                <p className="mt-2 text-[15.5px] text-inkSoft max-w-[540px]">
                  {t.fleet.subheadingPre}{' '}
                  <strong className="text-ink font-semibold">{t.fleet.subheadingBold}</strong>{' '}
                  {t.fleet.subheadingPost}
                </p>
              </div>

              {/* Compact Capacity Indicator Pill */}
              <div className="rounded-[18px] bg-surface border border-hairlineSoft px-4 py-3 min-w-[260px]">
                <div className="flex items-center justify-between text-[12px] mb-1.5">
                  <span className="font-semibold text-ink">
                    {t.fleet.yourFleet}: {totalCars} / {MAX_TOTAL_CARS} {t.fleet.cars}
                  </span>
                  {bulkDiscountPercent > 0 ? (
                    <span className="font-bold text-electric">
                      {bulkDiscountPercent}% {t.fleet.off}
                    </span>
                  ) : (
                    <span className="text-inkSoft">{t.fleet.fivePlusHint}</span>
                  )}
                </div>
                <div className="h-1.5 rounded-full bg-hairline overflow-hidden">
                  <div
                    className="h-full rounded-full bg-electric transition-all duration-300"
                    style={{
                      width: `${Math.min(100, (totalCars / MAX_TOTAL_CARS) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Filter & Search Toolbar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-7 pb-4 border-b border-hairlineSoft">
              {/* Category Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
                {CATEGORIES.map((cat) => {
                  const active = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`shrink-0 h-9 px-4 rounded-full text-[13px] font-medium transition-all ${
                        active
                          ? 'bg-ink text-white'
                          : 'bg-surface text-inkSoft hover:text-ink hover:bg-surfaceHover'
                      }`}
                    >
                      {t.categoryLabels[cat.id]}
                    </button>
                  );
                })}
              </div>

              {/* Search + Sort */}
              <div className="flex items-center gap-2 shrink-0">
                <div className="relative flex-1 sm:w-[210px]">
                  <Search className="w-3.5 h-3.5 text-inkSoft absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.fleet.searchPlaceholder}
                    className="w-full h-9 pl-9 pr-3 rounded-full bg-surface text-[13px] text-ink placeholder:text-inkFaint outline-none focus:ring-2 focus:ring-ink/15"
                  />
                </div>
                <div className="relative inline-flex items-center">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-inkSoft absolute left-3 pointer-events-none" />
                  <select
                    value={sortBy}
                    onChange={(e) =>
                      setSortBy(
                        e.target.value as 'featured' | 'price_asc' | 'seats_desc'
                      )
                    }
                    className="h-9 pl-8 pr-4 rounded-full bg-surface text-[13px] font-medium text-ink outline-none cursor-pointer"
                  >
                    <option value="featured">{t.fleet.sortFeatured}</option>
                    <option value="price_asc">{t.fleet.sortLow}</option>
                    <option value="seats_desc">{t.fleet.sortSeats}</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Cards Grid */}
            {filteredVehicles.length === 0 ? (
              <div className="rounded-[24px] bg-surface border border-hairlineSoft py-16 text-center">
                <p className="font-display font-bold text-[19px] text-ink">
                  {t.fleet.noMatchTitle}
                </p>
                <p className="mt-1 text-[14px] text-inkSoft">
                  {t.fleet.noMatchSub}
                </p>
                <button
                  onClick={() => {
                    setActiveCategory('all');
                    setSearchQuery('');
                  }}
                  className="mt-4 h-9 px-5 rounded-full bg-ink text-white text-[13px] font-semibold"
                >
                  {t.fleet.resetFilters}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredVehicles.map((vehicle) => (
                  <VehicleCard
                    key={vehicle.id}
                    vehicle={vehicle}
                    quantity={getQty(vehicle.id)}
                    tripType={bookingDetails.tripType}
                    remainingFleetSlots={remainingSlots}
                    onAdd={(id) => setVehicleQuantity(id, 1)}
                    onIncrement={(id) => setVehicleQuantity(id, getQty(id) + 1)}
                    onDecrement={(id) => setVehicleQuantity(id, getQty(id) - 1)}
                    onOpenDetail={(v) => setSelectedVehicle(v)}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Wedding & Party Pre-Built Fleet Packages */}
        <PackagesSection onSelectPackage={handleLoadPackage} />

        {/* Discounts, How it Works, Features, Reviews, FAQ, CTA & Footer */}
        <InfoSections
          currentCarsCount={totalCars}
          onScrollFleet={() => scrollTo('fleet')}
          onOpenAuth={(mode) => {
            setAuthMode(mode);
            setIsAuthOpen(true);
          }}
        />
      </main>

      {/* Sticky Floating Fleet Summary Bar (Visible when >= 1 car selected) */}
      {totalCars > 0 && !isCartOpen && (
        <div className="fixed bottom-4 inset-x-4 z-30 flex justify-center pointer-events-none no-print">
          <div className="pointer-events-auto w-full max-w-[680px] rounded-full bg-ink text-white shadow-float border border-white/10 pl-3 pr-2 py-2 flex items-center justify-between gap-3 animate-fade-in-up">
            <div className="flex items-center gap-3 min-w-0">
              <div className="hidden sm:flex -space-x-2 shrink-0">
                {fleetItems.slice(0, 3).map((item) => {
                  const v = VEHICLES.find((veh) => veh.id === item.vehicleId);
                  if (!v) return null;
                  return (
                    <img
                      key={item.vehicleId}
                      src={v.image}
                      alt={v.name}
                      className="w-9 h-9 rounded-full object-cover ring-2 ring-ink bg-surface"
                    />
                  );
                })}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[13.5px] font-bold truncate">
                    {totalCars} / {MAX_TOTAL_CARS} {t.fleet.cars} {t.fleet.selected}
                  </span>
                  {bulkDiscountPercent > 0 && (
                    <span className="hidden sm:inline-flex px-2 py-0.5 rounded-full bg-electric text-white text-[10.5px] font-bold">
                      {bulkDiscountPercent}% {t.fleet.off}
                    </span>
                  )}
                </div>
                <p className="text-[12px] text-white/70 truncate tabular-nums">
                  {t.fleet.estFor} {formatINR(estimatedGrandTotal)} · {days} {days > 1 ? t.fleet.days : t.fleet.day}
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(true)}
              className="shrink-0 h-10 px-5 rounded-full bg-white text-ink text-[13.5px] font-semibold hover:bg-neutral-100 transition-colors inline-flex items-center gap-1.5"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              {t.fleet.reviewAndBook}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Vehicle Detail Modal */}
      <VehicleDetailModal
        vehicle={selectedVehicle}
        quantity={selectedVehicle ? getQty(selectedVehicle.id) : 0}
        decor={selectedVehicle ? getDecor(selectedVehicle.id) : 'none'}
        tripType={bookingDetails.tripType}
        remainingFleetSlots={remainingSlots}
        onClose={() => setSelectedVehicle(null)}
        onSetQuantity={setVehicleQuantity}
        onSetDecor={setVehicleDecor}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Fleet Cart & Checkout Drawer */}
      <FleetDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        fleetItems={fleetItems}
        vehicles={VEHICLES}
        bookingDetails={bookingDetails}
        currentUser={currentUser}
        onChangeDetails={(partial) =>
          setBookingDetails((prev) => ({ ...prev, ...partial }))
        }
        onUpdateQuantity={setVehicleQuantity}
        onUpdateDecor={setVehicleDecor}
        onRemoveItem={(id) => setVehicleQuantity(id, 0)}
        onClearFleet={() => setFleetItems([])}
        onSubmitBooking={handleSubmitBooking}
        onRequestAuth={() => {
          setAuthMode('login');
          setIsAuthOpen(true);
        }}
      />

      {/* Auth Modal (Login / Signup) */}
      <AuthModal
        isOpen={isAuthOpen}
        initialMode={authMode}
        onClose={() => setIsAuthOpen(false)}
        onLogin={handleLogin}
        onSignup={handleSignup}
        onQuickDemoLogin={handleQuickDemoLogin}
      />

      {/* My Bookings Modal */}
      <MyBookingsModal
        isOpen={isMyBookingsOpen}
        onClose={() => setIsMyBookingsOpen(false)}
        user={currentUser}
        bookings={bookings}
        onCancelBooking={handleCancelBooking}
        onRebook={handleRebook}
      />

      {/* Booking Confirmation Modal */}
      {confirmedBooking && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in-up"
          onClick={() => setConfirmedBooking(null)}
        >
          <div
            className="w-full max-w-[460px] rounded-[28px] bg-white border border-hairline shadow-float p-6 sm:p-7 text-center relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setConfirmedBooking(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-surface flex items-center justify-center text-ink"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="w-14 h-14 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-7 h-7 text-electric" />
            </div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-electric">
              Booking Confirmed
            </p>
            <h3 className="mt-1 font-display font-bold text-[26px] text-ink">
              {confirmedBooking.id}
            </h3>
            <p className="mt-2 text-[14px] text-inkSoft">
              Your fleet of <strong className="text-ink">{confirmedBooking.totalCars} cars</strong>{' '}
              for <strong className="text-ink">{formatDisplayDate(confirmedBooking.pickupDate)}</strong>{' '}
              is saved under your Vinod Travels account.
            </p>

            <div className="mt-5 rounded-[18px] bg-surface p-4 text-left space-y-1.5 text-[13px]">
              <div className="flex justify-between">
                <span className="text-inkSoft">Pickup Venue</span>
                <span className="font-semibold text-ink truncate max-w-[200px]">
                  {confirmedBooking.pickupLocation}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-inkSoft">Vehicles</span>
                <span className="font-semibold text-ink">
                  {confirmedBooking.totalCars} total cars
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-inkSoft">Estimated Total</span>
                <span className="font-display font-bold text-ink">
                  {formatINR(confirmedBooking.grandTotal)}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2">
              <a
                href={BUSINESS_CONTACT.whatsappUrl(
                  `Hello Vinod Travels! New booking confirmed: ${confirmedBooking.id} | ${confirmedBooking.totalCars} cars | Date: ${confirmedBooking.pickupDate} | Venue: ${confirmedBooking.pickupLocation} | Est. Total: ${formatINR(
                    confirmedBooking.grandTotal
                  )}`
                )}
                target="_blank"
                rel="noreferrer"
                className="w-full h-11 rounded-full bg-electric text-white text-[14px] font-semibold hover:bg-electricHover inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                {t.bookings.sendWhatsapp}
              </a>
              <button
                onClick={() => {
                  setConfirmedBooking(null);
                  setIsMyBookingsOpen(true);
                }}
                className="w-full h-11 rounded-full bg-ink text-white text-[14px] font-semibold hover:bg-neutral-800 inline-flex items-center justify-center gap-2"
              >
                <CalendarCheck className="w-4 h-4" />
                {t.bookings.viewMyBookings}
              </button>
              <button
                onClick={() => setConfirmedBooking(null)}
                className="w-full h-10 rounded-full bg-surface text-ink text-[13.5px] font-medium hover:bg-surfaceHover"
              >
                {t.bookings.done}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Toast Notification */}
      {toast && (
        <div className="fixed top-[78px] left-1/2 -translate-x-1/2 z-50 animate-fade-in-up pointer-events-none no-print">
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-semibold shadow-float whitespace-nowrap ${
              toast.tone === 'blue' ? 'bg-electric text-white' : 'bg-ink text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>{toast.text}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
