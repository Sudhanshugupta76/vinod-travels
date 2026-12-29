import React from 'react';
import { ArrowRight, Calendar, Car, CheckCircle2, MapPin, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { TRIP_TYPES } from '../data/fleetData';
import { BookingDetails, TripType } from '../types';

interface HeroProps {
  bookingDetails: BookingDetails;
  onChangeDetails: (partial: Partial<BookingDetails>) => void;
  onExploreFleet: () => void;
  onScrollPackages: () => void;
  onQuickAddErtiga: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  bookingDetails,
  onChangeDetails,
  onExploreFleet,
  onScrollPackages,
  onQuickAddErtiga,
}) => {
  return (
    <section id="top" className="relative pt-10 sm:pt-14 pb-14 px-4 sm:px-6 overflow-x-clip">
      <div className="mx-auto max-w-[1200px]">
        {/* Centered Mobbin-style editorial headline */}
        <div className="text-center max-w-[880px] mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-hairlineSoft text-[12.5px] font-medium text-ink mb-6">
            <span className="w-2 h-2 rounded-full bg-electric" />
            <span>Vinod Travels</span>
            <span className="text-inkFaint">·</span>
            <span className="text-inkSoft">Ertiga Specialist &amp; up to 30 cars per booking</span>
          </div>

          <h1 className="font-display font-bold text-[42px] sm:text-[62px] lg:text-[74px] leading-[1.03] tracking-[-0.04em] text-ink">
            Book{' '}
            <span
              className="inline-flex items-center justify-center align-middle mx-1 -mt-2 w-[56px] h-[38px] sm:w-[76px] sm:h-[50px] rounded-[14px] sm:rounded-[16px] bg-surface border border-hairline overflow-hidden shadow-card"
              title="Maruti Suzuki Ertiga"
            >
              <img
                src="/images/ertiga.jpg"
                alt="Ertiga"
                className="w-full h-full object-cover"
              />
            </span>{' '}
            Ertiga &amp;
            <br />
            wedding{' '}
            <span
              className="inline-flex items-center justify-center align-middle mx-1 -mt-2 w-[56px] h-[38px] sm:w-[76px] sm:h-[50px] rounded-[14px] sm:rounded-[16px] bg-surface border border-hairline overflow-hidden shadow-card"
              title="Wedding Convoy"
            >
              <img
                src="/images/innova-crysta.jpg"
                alt="Innova Crysta"
                className="w-full h-full object-cover"
              />
            </span>{' '}
            fleets in
            <br />
            one booking.
          </h1>

          <p className="mt-6 text-[16px] sm:text-[18.5px] leading-[1.55] text-inkSoft max-w-[600px] mx-auto">
            Self-book clean AC cars for shadi, baraat, parties, and outstation trips.
            Combine Ertiga with SUVs, sedans, and Tempo Travellers — up to 30 cars together.
          </p>

          {/* Dual stadium-pill CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={onExploreFleet}
              className="h-12 px-7 rounded-full bg-ink text-white text-[14.5px] font-semibold hover:bg-neutral-800 transition-all inline-flex items-center gap-2"
            >
              Build your fleet
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onScrollPackages}
              className="h-12 px-7 rounded-full bg-surface text-ink border border-hairlineSoft text-[14.5px] font-semibold hover:bg-surfaceHover transition-all"
            >
              View shadi packages
            </button>
          </div>
        </div>

        {/* Product-First Interactive Quick Search & Booking Control Panel */}
        <div className="mt-12 sm:mt-14 mx-auto max-w-[1040px]">
          <div className="rounded-[24px] bg-white border border-hairline shadow-float p-3 sm:p-4">
            {/* Trip Purpose Pill Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-3 border-b border-hairlineSoft">
              {TRIP_TYPES.map((t) => {
                const active = bookingDetails.tripType === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => onChangeDetails({ tripType: t.id as TripType })}
                    className={`shrink-0 h-9 px-4 rounded-full text-[13px] font-medium transition-all ${
                      active
                        ? 'bg-ink text-white'
                        : 'bg-surface text-inkSoft hover:text-ink hover:bg-surfaceHover'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>

            {/* Search Inputs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 pt-3">
              <div className="md:col-span-4 rounded-[16px] bg-surface px-4 py-2.5 focus-within:ring-2 focus-within:ring-ink/15 transition-all">
                <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.04em] text-inkSoft">
                  <MapPin className="w-3 h-3 text-electric" />
                  Pickup Location / Venue
                </label>
                <input
                  type="text"
                  value={bookingDetails.pickupLocation}
                  onChange={(e) => onChangeDetails({ pickupLocation: e.target.value })}
                  placeholder="Enter pickup address or hall"
                  className="mt-1 w-full bg-transparent text-[14px] font-medium text-ink placeholder:text-inkFaint outline-none"
                />
              </div>

              <div className="md:col-span-3 rounded-[16px] bg-surface px-4 py-2.5 focus-within:ring-2 focus-within:ring-ink/15 transition-all">
                <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.04em] text-inkSoft">
                  <Calendar className="w-3 h-3 text-electric" />
                  Pickup Date
                </label>
                <input
                  type="date"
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
                  className="mt-1 w-full bg-transparent text-[14px] font-medium text-ink outline-none"
                />
              </div>

              <div className="md:col-span-3 rounded-[16px] bg-surface px-4 py-2.5 focus-within:ring-2 focus-within:ring-ink/15 transition-all">
                <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.04em] text-inkSoft">
                  <Calendar className="w-3 h-3 text-inkSoft" />
                  Return Date
                </label>
                <input
                  type="date"
                  min={bookingDetails.pickupDate}
                  value={bookingDetails.returnDate}
                  onChange={(e) => onChangeDetails({ returnDate: e.target.value })}
                  className="mt-1 w-full bg-transparent text-[14px] font-medium text-ink outline-none"
                />
              </div>

              <div className="md:col-span-2 flex">
                <button
                  onClick={onExploreFleet}
                  className="w-full min-h-[58px] rounded-[16px] bg-ink text-white text-[14px] font-semibold hover:bg-neutral-800 transition-colors flex items-center justify-center gap-1.5 px-4"
                >
                  Select cars
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Crisp Editorial Showcase Window */}
          <div className="mt-6 rounded-[24px] overflow-hidden border border-hairline bg-surface relative">
            <img
              src="/images/wedding-fleet.jpg"
              alt="Vinod Travels white wedding Ertiga convoy parked at courtyard"
              className="w-full h-[260px] sm:h-[380px] lg:h-[440px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

            {/* Floating Bottom Overlay Content */}
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="text-white max-w-[520px]">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[12px] font-medium mb-2.5">
                  <Sparkles className="w-3.5 h-3.5 text-white" />
                  <span>Wedding &amp; Party Convoy Specialist</span>
                </div>
                <h2 className="font-display font-bold text-[22px] sm:text-[30px] leading-[1.15] tracking-[-0.03em]">
                  Matched white Ertigas ready for your big day.
                </h2>
              </div>

              <button
                onClick={onQuickAddErtiga}
                className="shrink-0 h-11 px-5 rounded-full bg-white text-ink text-[13.5px] font-semibold hover:bg-neutral-100 transition-colors inline-flex items-center gap-2 self-start sm:self-auto"
              >
                <Car className="w-4 h-4 text-electric" />
                Quick add Ertiga
              </button>
            </div>
          </div>

          {/* Clean Monochrome Key Metrics Strip */}
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { icon: Car, value: '30 Cars Max', label: 'Single or mixed bulk booking' },
              { icon: Users, value: '18+ Ertigas', label: 'Pearl white matched fleet' },
              { icon: ShieldCheck, value: '100% Verified', label: 'Uniformed AC chauffeurs' },
              { icon: CheckCircle2, value: 'Up to 15% Off', label: 'Auto discount on 5+ cars' },
            ].map((stat) => (
              <div
                key={stat.value}
                className="rounded-[18px] bg-surface border border-hairlineSoft px-4 py-3.5 flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-[12px] bg-white border border-hairlineSoft flex items-center justify-center shrink-0">
                  <stat.icon className="w-4 h-4 text-ink" />
                </div>
                <div className="min-w-0">
                  <p className="text-[14.5px] font-bold text-ink leading-tight truncate">
                    {stat.value}
                  </p>
                  <p className="text-[12px] text-inkSoft truncate">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
