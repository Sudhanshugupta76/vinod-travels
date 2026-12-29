import React, { useState } from 'react';
import {
  Calendar,
  Car,
  CheckCircle2,
  MapPin,
  Printer,
  RotateCcw,
  X,
  XCircle,
} from 'lucide-react';
import { DECOR_PRICING, TRIP_TYPES } from '../data/fleetData';
import { TEXT, useLanguage } from '../i18n/LanguageContext';
import { BookingRecord, BookingStatus, UserAccount } from '../types';
import { formatDisplayDate, formatINR } from '../utils/storage';

interface MyBookingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserAccount | null;
  bookings: BookingRecord[];
  onCancelBooking: (bookingId: string) => void;
  onRebook: (booking: BookingRecord) => void;
}

export const MyBookingsModal: React.FC<MyBookingsModalProps> = ({
  isOpen,
  onClose,
  user,
  bookings,
  onCancelBooking,
  onRebook,
}) => {
  const [filter, setFilter] = useState<'All' | BookingStatus>('All');
  const [invoiceBooking, setInvoiceBooking] = useState<BookingRecord | null>(null);
  const { lang } = useLanguage();
  const t = TEXT[lang];

  if (!isOpen || !user) return null;

  const userBookings = bookings.filter((b) => b.userId === user.id);
  const filtered =
    filter === 'All' ? userBookings : userBookings.filter((b) => b.status === filter);

  const totalCarsBooked = userBookings
    .filter((b) => b.status !== 'Cancelled')
    .reduce((sum, b) => sum + b.totalCars, 0);
  const activeCount = userBookings.filter(
    (b) => b.status === 'Confirmed' || b.status === 'Pending Dispatch'
  ).length;

  const getStatusClass = (status: BookingStatus) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-blue-50 text-electric border-blue-200';
      case 'Pending Dispatch':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Completed':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Cancelled':
        return 'bg-surface text-inkSoft border-hairline';
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/45 backdrop-blur-sm animate-fade-in-up"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[920px] max-h-[90vh] rounded-[28px] bg-white border border-hairline shadow-float flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-hairline flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-[22px] sm:text-[25px] text-ink leading-tight">
              {t.bookings.title}
            </h2>
            <p className="text-[13px] text-inkSoft">
              {t.bookings.signedInAs} <span className="font-semibold text-ink">{user.name}</span> ·{' '}
              {user.phone}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-surface hover:bg-surfaceHover flex items-center justify-center text-ink"
            aria-label="Close my bookings"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 bg-subtle/50">
          {invoiceBooking ? (
            /* Printable Invoice View */
            <div className="rounded-[22px] bg-white border border-hairline p-5">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-3.5 border-b border-hairline">
                <div>
                  <p className="text-[11.5px] font-semibold uppercase tracking-wider text-electric">
                    {t.bookings.invoiceHeading}
                  </p>
                  <h3 className="mt-0.5 font-display font-bold text-[22px] text-ink">
                    {invoiceBooking.id}
                  </h3>
                  <p className="text-[12.5px] text-inkSoft">
                    Booked on {formatDisplayDate(invoiceBooking.createdAt.slice(0, 10))} ·
                    Status: <strong className="text-ink">{invoiceBooking.status}</strong>
                  </p>
                </div>
                <div className="flex items-center gap-2 no-print">
                  <button
                    onClick={() => window.print()}
                    className="h-9 px-4 rounded-full bg-ink text-white text-[13px] font-semibold inline-flex items-center gap-1.5"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    {t.bookings.printPdf}
                  </button>
                  <button
                    onClick={() => setInvoiceBooking(null)}
                    className="h-9 px-4 rounded-full bg-surface text-ink text-[13px] font-medium"
                  >
                    {t.bookings.back}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-3.5 border-b border-hairlineSoft text-[13px]">
                <div>
                  <p className="text-[11px] font-semibold uppercase text-inkSoft mb-0.5">
                    Customer Details
                  </p>
                  <p className="font-semibold text-ink">{invoiceBooking.contactName}</p>
                  <p className="text-inkSoft">{invoiceBooking.contactPhone}</p>
                  <p className="text-inkSoft">{invoiceBooking.contactEmail}</p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase text-inkSoft mb-0.5">
                    Trip &amp; Dates
                  </p>
                  <p className="font-semibold text-ink">
                    {formatDisplayDate(invoiceBooking.pickupDate)} to{' '}
                    {formatDisplayDate(invoiceBooking.returnDate)} ({invoiceBooking.days}{' '}
                    day{invoiceBooking.days > 1 ? 's' : ''})
                  </p>
                  <p className="text-inkSoft">{invoiceBooking.pickupLocation}</p>
                  <p className="text-inkSoft">{invoiceBooking.dropLocation}</p>
                </div>
              </div>

              <div className="py-3 overflow-x-auto">
                <table className="w-full text-left text-[13px]">
                  <thead>
                    <tr className="border-b border-hairline text-inkSoft text-[11.5px]">
                      <th className="py-1.5 font-medium">Vehicle</th>
                      <th className="py-1.5 font-medium text-center">Qty</th>
                      <th className="py-1.5 font-medium">Rate / Day</th>
                      <th className="py-1.5 font-medium">Decor</th>
                      <th className="py-1.5 font-medium text-right">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hairlineSoft">
                    {invoiceBooking.vehicles.map((v) => (
                      <tr key={v.vehicleId}>
                        <td className="py-2 font-semibold text-ink">{v.vehicleName}</td>
                        <td className="py-2 text-center tabular-nums">{v.quantity}</td>
                        <td className="py-2 tabular-nums">
                          {formatINR(v.unitPricePerDay)}
                        </td>
                        <td className="py-2 text-inkSoft">
                          {DECOR_PRICING[v.decor].label}
                        </td>
                        <td className="py-2 text-right font-semibold tabular-nums">
                          {formatINR(v.subtotal)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="pt-3 border-t border-hairline max-w-[320px] ml-auto space-y-1 text-[13px]">
                <div className="flex justify-between text-inkSoft">
                  <span>Base Rental</span>
                  <span>{formatINR(invoiceBooking.baseTotal)}</span>
                </div>
                {invoiceBooking.decorTotal > 0 && (
                  <div className="flex justify-between text-inkSoft">
                    <span>Decoration</span>
                    <span>{formatINR(invoiceBooking.decorTotal)}</span>
                  </div>
                )}
                <div className="flex justify-between text-inkSoft">
                  <span>Driver Allowance</span>
                  <span>{formatINR(invoiceBooking.driverAllowance)}</span>
                </div>
                {invoiceBooking.bulkDiscountAmount > 0 && (
                  <div className="flex justify-between text-electric font-semibold">
                    <span>Bulk Discount ({invoiceBooking.bulkDiscountPercent}%)</span>
                    <span>-{formatINR(invoiceBooking.bulkDiscountAmount)}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-hairlineSoft flex justify-between font-display font-bold text-[18px] text-ink">
                  <span>Grand Total</span>
                  <span>{formatINR(invoiceBooking.grandTotal)}</span>
                </div>
                <p className="text-[11.5px] text-inkSoft text-right">
                  Payment mode: {invoiceBooking.paymentMode}
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Quick Stats Row */}
              <div className="grid grid-cols-3 gap-3 mb-5">
                {[
                  { label: t.bookings.totalBookings, value: userBookings.length },
                  { label: t.bookings.activeTrips, value: activeCount },
                  { label: t.bookings.totalCarsBooked, value: totalCarsBooked },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[18px] bg-white border border-hairline px-4 py-3.5"
                  >
                    <p className="text-[11.5px] font-medium text-inkSoft">{stat.label}</p>
                    <p className="mt-0.5 font-display font-bold text-[24px] text-ink tabular-nums">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar mb-4">
                {(['All', 'Confirmed', 'Completed', 'Cancelled'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setFilter(tab)}
                    className={`shrink-0 h-8 px-4 rounded-full text-[12.5px] font-semibold transition-colors ${
                      filter === tab
                        ? 'bg-ink text-white'
                        : 'bg-white border border-hairline text-inkSoft hover:text-ink'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Booking Cards */}
              {filtered.length === 0 ? (
                <div className="rounded-[22px] bg-white border border-hairline p-10 text-center">
                  <Car className="w-8 h-8 text-inkFaint mx-auto mb-3" />
                  <p className="font-display font-bold text-[17px] text-ink">
                    No bookings in this view
                  </p>
                  <p className="mt-1 text-[13.5px] text-inkSoft">
                    Book Ertiga or a full 30-car fleet and it will appear right here.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filtered.map((booking) => {
                    const tripLabel =
                      TRIP_TYPES.find((t) => t.id === booking.tripType)?.label ||
                      booking.tripType;
                    return (
                      <div
                        key={booking.id}
                        className="rounded-[22px] bg-white border border-hairline p-5"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-hairlineSoft">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-display font-bold text-[17px] text-ink">
                                {booking.id}
                              </span>
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[11.5px] font-semibold border ${getStatusClass(
                                  booking.status
                                )}`}
                              >
                                {booking.status}
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full bg-surface text-ink text-[11.5px] font-medium">
                                {tripLabel}
                              </span>
                            </div>
                            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-inkSoft">
                              <span className="inline-flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5 text-electric" />
                                {formatDisplayDate(booking.pickupDate)}
                                {booking.days > 1
                                  ? ` → ${formatDisplayDate(booking.returnDate)} (${booking.days}d)`
                                  : ` · ${booking.pickupTime}`}
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <MapPin className="w-3.5 h-3.5" />
                                {booking.pickupLocation}
                              </span>
                            </div>
                          </div>

                          <div className="text-left sm:text-right">
                            <p className="font-display font-bold text-[20px] text-ink tabular-nums">
                              {formatINR(booking.grandTotal)}
                            </p>
                            <p className="text-[12px] text-inkSoft">
                              {booking.totalCars} car{booking.totalCars > 1 ? 's' : ''}
                              {booking.bulkDiscountPercent > 0
                                ? ` · ${booking.bulkDiscountPercent}% off applied`
                                : ''}
                            </p>
                          </div>
                        </div>

                        {/* Vehicles Snapshot */}
                        <div className="py-4 flex flex-wrap gap-2.5">
                          {booking.vehicles.map((v) => (
                            <div
                              key={v.vehicleId}
                              className="inline-flex items-center gap-2.5 pr-3.5 p-1.5 rounded-[14px] bg-surface border border-hairlineSoft"
                            >
                              <img
                                src={v.image}
                                alt={v.vehicleName}
                                className="w-12 h-8 rounded-[9px] object-cover"
                              />
                              <div className="leading-tight">
                                <p className="text-[12.5px] font-semibold text-ink">
                                  {v.quantity}× {v.vehicleName}
                                </p>
                                <p className="text-[10.5px] text-inkSoft">
                                  {DECOR_PRICING[v.decor].label}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>

                        {booking.eventNotes && (
                          <p className="mb-3.5 text-[12.5px] text-inkSoft bg-subtle px-3.5 py-2 rounded-[12px]">
                            Note: {booking.eventNotes}
                          </p>
                        )}

                        {/* Actions */}
                        <div className="pt-3 border-t border-hairlineSoft flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[12px] text-inkSoft">
                            <CheckCircle2 className="w-3.5 h-3.5 text-inkSoft" />
                            {booking.paymentMode}
                          </span>
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              onClick={() => setInvoiceBooking(booking)}
                              className="h-8 px-3.5 rounded-full bg-surface hover:bg-surfaceHover text-ink text-[12.5px] font-semibold inline-flex items-center gap-1.5"
                            >
                              <Printer className="w-3.5 h-3.5" />
                              {t.bookings.invoice}
                            </button>
                            <button
                              onClick={() => onRebook(booking)}
                              className="h-8 px-3.5 rounded-full bg-ink hover:bg-neutral-800 text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              {t.bookings.rebook}
                            </button>
                            {booking.status === 'Confirmed' && (
                              <button
                                onClick={() => onCancelBooking(booking.id)}
                                className="h-8 px-3.5 rounded-full border border-red-200 text-red-600 hover:bg-red-50 text-[12.5px] font-semibold inline-flex items-center gap-1.5"
                              >
                                <XCircle className="w-3.5 h-3.5" />
                                {t.bookings.cancel}
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
