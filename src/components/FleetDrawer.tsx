import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Car,
  CheckCircle2,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  BULK_DISCOUNT_TIERS,
  DECOR_PRICING,
  getBulkDiscountPercent,
  MAX_TOTAL_CARS,
  TRIP_TYPES,
} from '../data/fleetData';
import {
  BookingDetails,
  DecorOption,
  FleetSelectionItem,
  TripType,
  UserAccount,
  Vehicle,
} from '../types';
import { calcDaysBetween, formatINR } from '../utils/storage';

interface FleetDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  fleetItems: FleetSelectionItem[];
  vehicles: Vehicle[];
  bookingDetails: BookingDetails;
  currentUser: UserAccount | null;
  onChangeDetails: (partial: Partial<BookingDetails>) => void;
  onUpdateQuantity: (vehicleId: string, qty: number) => void;
  onUpdateDecor: (vehicleId: string, decor: DecorOption) => void;
  onRemoveItem: (vehicleId: string) => void;
  onClearFleet: () => void;
  onSubmitBooking: (paymentMode: 'Pay Advance (20%)' | 'Pay at Pickup' | 'UPI / Bank Invoice') => void;
  onRequestAuth: () => void;
}

export const FleetDrawer: React.FC<FleetDrawerProps> = ({
  isOpen,
  onClose,
  fleetItems,
  vehicles,
  bookingDetails,
  currentUser,
  onChangeDetails,
  onUpdateQuantity,
  onUpdateDecor,
  onRemoveItem,
  onClearFleet,
  onSubmitBooking,
  onRequestAuth,
}) => {
  const [step, setStep] = useState<'fleet' | 'details'>('fleet');
  const [paymentMode, setPaymentMode] = useState<
    'Pay Advance (20%)' | 'Pay at Pickup' | 'UPI / Bank Invoice'
  >('Pay Advance (20%)');
  const [error, setError] = useState<string>('');

  if (!isOpen) return null;

  const totalCars = fleetItems.reduce((sum, i) => sum + i.quantity, 0);
  const remainingSlots = MAX_TOTAL_CARS - totalCars;
  const days = calcDaysBetween(bookingDetails.pickupDate, bookingDetails.returnDate);
  const isWedding = bookingDetails.tripType === 'wedding';

  const enrichedItems = fleetItems
    .map((item) => {
      const vehicle = vehicles.find((v) => v.id === item.vehicleId);
      if (!vehicle) return null;
      const unitDayRate = isWedding ? vehicle.weddingPackageRate : vehicle.pricePerDay;
      const decorCostPerCar = DECOR_PRICING[item.decor].price;
      const lineBase = unitDayRate * item.quantity * days;
      const lineDecor = decorCostPerCar * item.quantity;
      return { ...item, vehicle, unitDayRate, decorCostPerCar, lineBase, lineDecor };
    })
    .filter(Boolean) as Array<
    FleetSelectionItem & {
      vehicle: Vehicle;
      unitDayRate: number;
      decorCostPerCar: number;
      lineBase: number;
      lineDecor: number;
    }
  >;

  const baseTotal = enrichedItems.reduce((sum, i) => sum + i.lineBase, 0);
  const decorTotal = enrichedItems.reduce((sum, i) => sum + i.lineDecor, 0);
  const driverAllowance = totalCars * 300 * days;
  const subtotalBeforeDiscount = baseTotal + decorTotal;
  const bulkDiscountPercent = getBulkDiscountPercent(totalCars);
  const bulkDiscountAmount = Math.round((subtotalBeforeDiscount * bulkDiscountPercent) / 100);
  const grandTotal = subtotalBeforeDiscount - bulkDiscountAmount + driverAllowance;
  const advanceAmount = Math.round(grandTotal * 0.2);

  const nextTier = BULK_DISCOUNT_TIERS.find((t) => totalCars < t.minCars);
  const carsToNextTier = nextTier ? nextTier.minCars - totalCars : 0;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (totalCars === 0) {
      setError('Please add at least one car to your fleet.');
      return;
    }
    if (!bookingDetails.pickupLocation.trim()) {
      setError('Please enter your pickup location or venue.');
      return;
    }
    if (!bookingDetails.contactName.trim() || !bookingDetails.contactPhone.trim()) {
      setError('Please enter your contact name and phone number.');
      return;
    }
    if (!currentUser) {
      onRequestAuth();
      return;
    }
    onSubmitBooking(paymentMode);
    setStep('fleet');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[540px] h-full bg-white shadow-drawer flex flex-col animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Drawer Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-hairline flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {step === 'details' && (
              <button
                onClick={() => setStep('fleet')}
                className="w-8 h-8 rounded-full bg-surface hover:bg-surfaceHover flex items-center justify-center text-ink"
                aria-label="Back to fleet"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div>
              <h2 className="font-display font-bold text-[19px] text-ink leading-tight">
                {step === 'fleet' ? 'Your Fleet Cart' : 'Trip & Event Details'}
              </h2>
              <p className="text-[12.5px] text-inkSoft">
                {totalCars} of {MAX_TOTAL_CARS} cars selected · {days} day
                {days > 1 ? 's' : ''}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-surface hover:bg-surfaceHover flex items-center justify-center text-ink"
            aria-label="Close fleet drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step Indicator + Capacity Meter */}
        <div className="px-5 sm:px-6 py-3 bg-subtle border-b border-hairlineSoft">
          <div className="flex items-center justify-between text-[12px] mb-1.5">
            <span className="font-semibold text-ink">
              Fleet capacity: {totalCars} / {MAX_TOTAL_CARS} cars
            </span>
            {bulkDiscountPercent > 0 ? (
              <span className="font-semibold text-electric">
                {bulkDiscountPercent}% bulk discount unlocked
              </span>
            ) : nextTier ? (
              <span className="text-inkSoft">
                Add {carsToNextTier} more for {nextTier.percent}% off
              </span>
            ) : null}
          </div>
          <div className="h-2 rounded-full bg-hairline overflow-hidden">
            <div
              className="h-full rounded-full bg-electric transition-all duration-300"
              style={{ width: `${Math.min(100, (totalCars / MAX_TOTAL_CARS) * 100)}%` }}
            />
          </div>
          <div className="mt-1.5 flex items-center justify-between text-[10.5px] text-inkSoft">
            <span>1</span>
            <span>5 (5% off)</span>
            <span>10 (10% off)</span>
            <span>20 (15% off)</span>
            <span>30 max</span>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5">
          {totalCars === 0 ? (
            <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-center py-10">
              <div className="w-14 h-14 rounded-[18px] bg-surface flex items-center justify-center mb-4">
                <Car className="w-7 h-7 text-inkSoft" />
              </div>
              <h3 className="font-display font-bold text-[19px] text-ink">
                Your fleet is empty
              </h3>
              <p className="mt-1.5 text-[14px] text-inkSoft max-w-[300px]">
                Add Maruti Suzuki Ertiga along with Innova Crysta, Dzire, Scorpio-N, or
                Tempo Traveller — up to 30 cars in one booking.
              </p>
              <button
                onClick={() => {
                  onClose();
                  document.getElementById('fleet')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="mt-6 h-10 px-6 rounded-full bg-ink text-white text-[13.5px] font-semibold hover:bg-neutral-800 transition-colors"
              >
                Browse fleet
              </button>
            </div>
          ) : step === 'fleet' ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-[12.5px] font-medium text-inkSoft">
                  Mix multiple models freely up to 30 total cars.
                </p>
                <button
                  onClick={onClearFleet}
                  className="text-[12px] font-medium text-inkSoft hover:text-red-600 transition-colors"
                >
                  Clear all
                </button>
              </div>

              {enrichedItems.map((item) => {
                const maxAllowed = Math.min(
                  item.vehicle.availableUnits,
                  item.quantity + remainingSlots
                );
                return (
                  <div
                    key={item.vehicleId}
                    className="rounded-[20px] border border-hairline bg-white p-3.5"
                  >
                    <div className="flex gap-3.5">
                      <img
                        src={item.vehicle.image}
                        alt={item.vehicle.name}
                        className="w-[92px] h-[64px] rounded-[12px] object-cover bg-surface shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h4 className="font-display font-bold text-[15px] text-ink truncate">
                              {item.vehicle.name}
                            </h4>
                            <p className="text-[12px] text-inkSoft">
                              {formatINR(item.unitDayRate)}/day · {item.vehicle.seats}{' '}
                              seats · {item.vehicle.availableUnits} ready
                            </p>
                          </div>
                          <button
                            onClick={() => onRemoveItem(item.vehicleId)}
                            className="p-1.5 rounded-full text-inkFaint hover:text-red-600 hover:bg-red-50 transition-colors"
                            aria-label={`Remove ${item.vehicle.name}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          {/* Stepper */}
                          <div className="inline-flex items-center h-8 rounded-full bg-surface border border-hairline p-0.5">
                            <button
                              onClick={() =>
                                onUpdateQuantity(item.vehicleId, item.quantity - 1)
                              }
                              className="w-7 h-7 rounded-full hover:bg-white flex items-center justify-center text-ink"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center text-[13px] font-bold tabular-nums text-ink">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                onUpdateQuantity(item.vehicleId, item.quantity + 1)
                              }
                              disabled={item.quantity >= maxAllowed}
                              className="w-7 h-7 rounded-full hover:bg-white flex items-center justify-center text-ink disabled:opacity-35"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="font-display font-bold text-[15px] text-ink tabular-nums">
                            {formatINR(item.lineBase + item.lineDecor)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Decor Selector Pills */}
                    <div className="mt-3 pt-3 border-t border-hairlineSoft flex flex-wrap items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-inkSoft mr-0.5" />
                      {(Object.keys(DECOR_PRICING) as DecorOption[]).map((dk) => {
                        const active = item.decor === dk;
                        const opt = DECOR_PRICING[dk];
                        return (
                          <button
                            key={dk}
                            onClick={() => onUpdateDecor(item.vehicleId, dk)}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors ${
                              active
                                ? 'bg-ink text-white'
                                : 'bg-surface text-inkSoft hover:text-ink'
                            }`}
                          >
                            {opt.label}
                            {opt.price > 0 ? ` +₹${opt.price}` : ''}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              {/* Quick "Add another model" prompt */}
              {remainingSlots > 0 && (
                <button
                  onClick={() => {
                    onClose();
                    document.getElementById('fleet')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full py-3 rounded-[16px] border border-dashed border-neutral-300 text-[13px] font-semibold text-inkSoft hover:text-ink hover:border-ink hover:bg-surface/60 transition-all flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  Add more cars ({remainingSlots} slot{remainingSlots > 1 ? 's' : ''} left)
                </button>
              )}
            </div>
          ) : (
            <form id="vinod-booking-form" onSubmit={handleConfirm} className="space-y-4">
              {error && (
                <div className="p-3 rounded-[14px] bg-red-50 border border-red-200 text-[13px] text-red-700 font-medium">
                  {error}
                </div>
              )}

              {/* Trip Type */}
              <div>
                <label className="block text-[12px] font-semibold text-ink mb-2">
                  Occasion / Trip Type
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {TRIP_TYPES.map((t) => (
                    <button
                      type="button"
                      key={t.id}
                      onClick={() => onChangeDetails({ tripType: t.id as TripType })}
                      className={`h-8 px-3 rounded-full text-[12px] font-medium transition-colors ${
                        bookingDetails.tripType === t.id
                          ? 'bg-ink text-white'
                          : 'bg-surface text-inkSoft hover:text-ink'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Pickup & Drop */}
              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className="flex items-center gap-1.5 text-[12px] font-semibold text-ink mb-1">
                    <MapPin className="w-3.5 h-3.5 text-electric" />
                    Pickup Address / Venue *
                  </label>
                  <input
                    type="text"
                    required
                    value={bookingDetails.pickupLocation}
                    onChange={(e) => onChangeDetails({ pickupLocation: e.target.value })}
                    placeholder="e.g., Hotel / Home / Banquet Gate"
                    className="w-full h-11 px-3.5 rounded-[14px] bg-surface border border-transparent focus:border-ink focus:bg-white text-[14px] outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-ink mb-1">
                    Drop Venue / Destination
                  </label>
                  <input
                    type="text"
                    value={bookingDetails.dropLocation}
                    onChange={(e) => onChangeDetails({ dropLocation: e.target.value })}
                    placeholder="e.g., Baraat Lawn / Airport / Return Trip"
                    className="w-full h-11 px-3.5 rounded-[14px] bg-surface border border-transparent focus:border-ink focus:bg-white text-[14px] outline-none transition-all"
                  />
                </div>
              </div>

              {/* Dates & Time */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                <div>
                  <label className="flex items-center gap-1 text-[11.5px] font-semibold text-ink mb-1">
                    <Calendar className="w-3 h-3 text-electric" />
                    Pickup Date
                  </label>
                  <input
                    type="date"
                    required
                    value={bookingDetails.pickupDate}
                    onChange={(e) => {
                      const nextStart = e.target.value;
                      onChangeDetails({
                        pickupDate: nextStart,
                        returnDate:
                          bookingDetails.returnDate < nextStart
                            ? nextStart
                            : bookingDetails.returnDate,
                      });
                    }}
                    className="w-full h-10 px-3 rounded-[12px] bg-surface text-[13px] outline-none focus:ring-2 focus:ring-ink/15"
                  />
                </div>
                <div>
                  <label className="block text-[11.5px] font-semibold text-ink mb-1">
                    Return Date
                  </label>
                  <input
                    type="date"
                    required
                    min={bookingDetails.pickupDate}
                    value={bookingDetails.returnDate}
                    onChange={(e) => onChangeDetails({ returnDate: e.target.value })}
                    className="w-full h-10 px-3 rounded-[12px] bg-surface text-[13px] outline-none focus:ring-2 focus:ring-ink/15"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-[11.5px] font-semibold text-ink mb-1">
                    Pickup Time
                  </label>
                  <input
                    type="time"
                    value={bookingDetails.pickupTime}
                    onChange={(e) => onChangeDetails({ pickupTime: e.target.value })}
                    className="w-full h-10 px-3 rounded-[12px] bg-surface text-[13px] outline-none focus:ring-2 focus:ring-ink/15"
                  />
                </div>
              </div>

              {/* Contact Info */}
              <div className="pt-2 border-t border-hairlineSoft space-y-3">
                <p className="text-[12.5px] font-semibold text-ink">Contact Information</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    required
                    value={bookingDetails.contactName}
                    onChange={(e) => onChangeDetails({ contactName: e.target.value })}
                    placeholder="Full name *"
                    className="w-full h-10 px-3.5 rounded-[12px] bg-surface text-[13.5px] outline-none focus:ring-2 focus:ring-ink/15"
                  />
                  <input
                    type="tel"
                    required
                    value={bookingDetails.contactPhone}
                    onChange={(e) => onChangeDetails({ contactPhone: e.target.value })}
                    placeholder="Mobile number *"
                    className="w-full h-10 px-3.5 rounded-[12px] bg-surface text-[13.5px] outline-none focus:ring-2 focus:ring-ink/15"
                  />
                </div>
                <input
                  type="email"
                  value={bookingDetails.contactEmail}
                  onChange={(e) => onChangeDetails({ contactEmail: e.target.value })}
                  placeholder="Email for invoice copy"
                  className="w-full h-10 px-3.5 rounded-[12px] bg-surface text-[13.5px] outline-none focus:ring-2 focus:ring-ink/15"
                />
                <textarea
                  rows={2}
                  value={bookingDetails.eventNotes}
                  onChange={(e) => onChangeDetails({ eventNotes: e.target.value })}
                  placeholder="Special instructions (e.g., all white Ertigas, baraat lineup time, ribbon color)"
                  className="w-full p-3 rounded-[12px] bg-surface text-[13.5px] outline-none focus:ring-2 focus:ring-ink/15 resize-none"
                />
              </div>

              {/* Payment Preference */}
              <div className="pt-2 border-t border-hairlineSoft">
                <p className="text-[12.5px] font-semibold text-ink mb-2">Payment Preference</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'Pay Advance (20%)', sub: `${formatINR(advanceAmount)} now` },
                      { id: 'Pay at Pickup', sub: 'Cash / UPI on arrival' },
                      { id: 'UPI / Bank Invoice', sub: 'Full GST bill option' },
                    ] as const
                  ).map((opt) => (
                    <button
                      type="button"
                      key={opt.id}
                      onClick={() => setPaymentMode(opt.id)}
                      className={`text-left p-2.5 rounded-[12px] border transition-all ${
                        paymentMode === opt.id
                          ? 'border-ink bg-ink text-white'
                          : 'border-hairline bg-white hover:bg-surface text-ink'
                      }`}
                    >
                      <p className="text-[12px] font-semibold leading-tight">{opt.id}</p>
                      <p
                        className={`mt-0.5 text-[10.5px] ${
                          paymentMode === opt.id ? 'text-white/75' : 'text-inkSoft'
                        }`}
                      >
                        {opt.sub}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {!currentUser && (
                <div className="rounded-[14px] bg-blue-50/70 border border-blue-200/80 p-3 flex items-center justify-between gap-3">
                  <p className="text-[12.5px] text-ink">
                    Log in or create an account to track this booking inside{' '}
                    <strong>My Bookings</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={onRequestAuth}
                    className="shrink-0 h-8 px-3.5 rounded-full bg-electric text-white text-[12px] font-semibold hover:bg-electricHover"
                  >
                    Log in
                  </button>
                </div>
              )}
            </form>
          )}
        </div>

        {/* Sticky Price Summary Footer */}
        {totalCars > 0 && (
          <div className="px-5 sm:px-6 py-4 bg-white border-t border-hairline">
            <div className="space-y-1.5 text-[13px] mb-3.5">
              <div className="flex justify-between text-inkSoft">
                <span>
                  Rental ({totalCars} car{totalCars > 1 ? 's' : ''} × {days} day
                  {days > 1 ? 's' : ''})
                </span>
                <span className="tabular-nums text-ink">{formatINR(baseTotal)}</span>
              </div>
              {decorTotal > 0 && (
                <div className="flex justify-between text-inkSoft">
                  <span>Wedding decor</span>
                  <span className="tabular-nums text-ink">{formatINR(decorTotal)}</span>
                </div>
              )}
              <div className="flex justify-between text-inkSoft">
                <span>Driver allowance (₹300/car/day)</span>
                <span className="tabular-nums text-ink">{formatINR(driverAllowance)}</span>
              </div>
              {bulkDiscountAmount > 0 && (
                <div className="flex justify-between text-electric font-semibold">
                  <span>Bulk fleet discount ({bulkDiscountPercent}%)</span>
                  <span className="tabular-nums">-{formatINR(bulkDiscountAmount)}</span>
                </div>
              )}
              <div className="pt-2 border-t border-hairlineSoft flex justify-between items-baseline">
                <span className="font-display font-bold text-[15px] text-ink">
                  Estimated Total
                </span>
                <span className="font-display font-bold text-[22px] text-ink tabular-nums">
                  {formatINR(grandTotal)}
                </span>
              </div>
            </div>

            {step === 'fleet' ? (
              <button
                onClick={() => setStep('details')}
                className="w-full h-12 rounded-full bg-ink text-white text-[14px] font-semibold hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
              >
                Continue to trip details
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                form="vinod-booking-form"
                className="w-full h-12 rounded-full bg-ink text-white text-[14px] font-semibold hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                {currentUser ? 'Confirm booking' : 'Log in & confirm booking'}
              </button>
            )}
            <p className="mt-2 flex items-center justify-center gap-1 text-[11px] text-inkSoft">
              <ShieldCheck className="w-3.5 h-3.5" />
              Tolls &amp; parking at actuals · Free modification up to 24h prior
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
