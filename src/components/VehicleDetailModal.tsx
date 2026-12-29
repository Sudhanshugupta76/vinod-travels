import React from 'react';
import { Briefcase, Check, Fuel, Minus, Plus, Settings2, Snowflake, Star, Users, X } from 'lucide-react';
import { DECOR_PRICING } from '../data/fleetData';
import { TEXT, useLanguage } from '../i18n/LanguageContext';
import { DecorOption, TripType, Vehicle } from '../types';
import { formatINR } from '../utils/storage';

interface VehicleDetailModalProps {
  vehicle: Vehicle | null;
  quantity: number;
  decor: DecorOption;
  tripType: TripType;
  remainingFleetSlots: number;
  onClose: () => void;
  onSetQuantity: (vehicleId: string, qty: number) => void;
  onSetDecor: (vehicleId: string, decor: DecorOption) => void;
  onOpenCart: () => void;
}

export const VehicleDetailModal: React.FC<VehicleDetailModalProps> = ({
  vehicle,
  quantity,
  decor,
  tripType,
  remainingFleetSlots,
  onClose,
  onSetQuantity,
  onSetDecor,
  onOpenCart,
}) => {
  const { lang } = useLanguage();
  const t = TEXT[lang];
  if (!vehicle) return null;

  const isWedding = tripType === 'wedding';
  const activeRate = isWedding ? vehicle.weddingPackageRate : vehicle.pricePerDay;
  const maxAllowed = Math.min(vehicle.availableUnits, quantity + remainingFleetSlots);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm animate-fade-in-up"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[780px] max-h-[90vh] overflow-y-auto rounded-[28px] bg-white border border-hairline shadow-float"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Studio Banner */}
        <div className="relative bg-surface aspect-[16/9] max-h-[300px] w-full overflow-hidden">
          <img
            src={vehicle.image}
            alt={vehicle.name}
            className="w-full h-full object-cover"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/95 border border-hairline flex items-center justify-center text-ink hover:bg-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-4 left-4 flex items-center gap-2">
            {vehicle.primaryBadge && (
              <span className="px-3 py-1 rounded-full bg-ink text-white text-[12px] font-semibold">
                {vehicle.primaryBadge}
              </span>
            )}
            <span className="px-3 py-1 rounded-full bg-white/95 border border-hairlineSoft text-ink text-[12px] font-medium">
              {vehicle.availableUnits} {t.detail.unitsAvailable}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 className="font-display font-bold text-[24px] sm:text-[28px] text-ink leading-tight">
                {vehicle.name}
              </h3>
              <p className="mt-1 text-[13.5px] text-inkSoft">
                {vehicle.modelYear} · {vehicle.colorName} · {vehicle.tripsCompleted.toLocaleString('en-IN')}+ trips completed
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface text-[13px] font-bold text-ink">
              <Star className="w-3.5 h-3.5 fill-ink text-ink" />
              {vehicle.rating.toFixed(1)} {t.detail.rating}
            </div>
          </div>

          <p className="mt-4 text-[14.5px] leading-relaxed text-inkSoft">
            {vehicle.description}
          </p>

          {/* Specs Grid */}
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {[
              { icon: Users, label: t.detail.capacity, value: `${vehicle.seats} ${t.fleet.seats}` },
              { icon: Briefcase, label: t.detail.luggage, value: `${vehicle.luggage} ${t.fleet.bags}` },
              { icon: Fuel, label: t.detail.fuel, value: vehicle.fuel },
              { icon: Settings2, label: t.detail.gearbox, value: vehicle.transmission },
              { icon: Snowflake, label: t.detail.cooling, value: vehicle.ac },
            ].map((spec) => (
              <div
                key={spec.label}
                className="rounded-[14px] bg-surface px-3 py-2.5 flex flex-col gap-0.5"
              >
                <spec.icon className="w-3.5 h-3.5 text-inkSoft mb-0.5" />
                <span className="text-[11px] text-inkSoft">{spec.label}</span>
                <span className="text-[12.5px] font-semibold text-ink truncate">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>

          {/* Highlights */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {vehicle.highlights.map((h) => (
              <div key={h} className="flex items-start gap-2 text-[13.5px] text-ink">
                <Check className="w-4 h-4 text-electric shrink-0 mt-0.5" />
                <span>{h}</span>
              </div>
            ))}
          </div>

          {/* Pricing Breakdown Strip */}
          <div className="mt-6 grid grid-cols-3 gap-2.5 p-3.5 rounded-[18px] bg-surface">
            <div>
              <p className="text-[11px] font-medium text-inkSoft uppercase tracking-wide">
                {t.detail.localParty}
              </p>
              <p className="mt-0.5 font-display font-bold text-[17px] text-ink">
                {formatINR(vehicle.pricePerDay)}
                <span className="text-[11px] font-normal text-inkSoft"> {t.fleet.perDay}</span>
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-inkSoft uppercase tracking-wide">
                {t.detail.weddingBaraat}
              </p>
              <p className="mt-0.5 font-display font-bold text-[17px] text-ink">
                {formatINR(vehicle.weddingPackageRate)}
                <span className="text-[11px] font-normal text-inkSoft"> {t.fleet.perDay}</span>
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-inkSoft uppercase tracking-wide">
                {t.detail.outstation}
              </p>
              <p className="mt-0.5 font-display font-bold text-[17px] text-ink">
                ₹{vehicle.pricePerKm}
                <span className="text-[11px] font-normal text-inkSoft"> /km</span>
              </p>
            </div>
          </div>

          {/* Optional Decor Selection */}
          <div className="mt-5">
            <p className="text-[12.5px] font-semibold text-ink mb-2">
              {t.detail.stylingTitle}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {(Object.keys(DECOR_PRICING) as DecorOption[]).map((key) => {
                const opt = DECOR_PRICING[key];
                const active = decor === key;
                return (
                  <button
                    key={key}
                    onClick={() => onSetDecor(vehicle.id, key)}
                    className={`text-left p-3 rounded-[14px] border transition-all ${
                      active
                        ? 'border-ink bg-ink text-white'
                        : 'border-hairline bg-white hover:bg-surface text-ink'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-semibold">{t.decorLabels[key]}</span>
                      <span
                        className={`text-[12px] font-medium ${
                          active ? 'text-white/80' : 'text-inkSoft'
                        }`}
                      >
                        {opt.price === 0 ? t.detail.free : `+${formatINR(opt.price)}`}
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-[11.5px] ${
                        active ? 'text-white/75' : 'text-inkSoft'
                      }`}
                    >
                      {opt.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sticky Bottom Control */}
          <div className="mt-6 pt-5 border-t border-hairlineSoft flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-[13px] font-medium text-inkSoft">{t.detail.quantity}</span>
              <div className="inline-flex items-center h-10 rounded-full bg-surface border border-hairline p-0.5">
                <button
                  onClick={() => onSetQuantity(vehicle.id, Math.max(0, quantity - 1))}
                  disabled={quantity <= 0}
                  className="w-9 h-9 rounded-full hover:bg-white flex items-center justify-center disabled:opacity-35"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-[14px] font-bold tabular-nums">
                  {quantity}
                </span>
                <button
                  onClick={() =>
                    onSetQuantity(vehicle.id, Math.min(maxAllowed, quantity + 1))
                  }
                  disabled={quantity >= maxAllowed}
                  className="w-9 h-9 rounded-full hover:bg-white flex items-center justify-center disabled:opacity-35"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <span className="text-[12px] text-inkSoft">
                {maxAllowed} {t.detail.maxNow}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              {quantity === 0 ? (
                <button
                  onClick={() => onSetQuantity(vehicle.id, Math.min(1, maxAllowed))}
                  disabled={maxAllowed <= 0}
                  className="h-11 px-6 rounded-full bg-ink text-white text-[13.5px] font-semibold hover:bg-neutral-800 transition-colors disabled:opacity-40"
                >
                  {t.detail.addToFleet} · {formatINR(activeRate)}{t.fleet.perDay}
                </button>
              ) : (
                <button
                  onClick={() => {
                    onClose();
                    onOpenCart();
                  }}
                  className="h-11 px-6 rounded-full bg-ink text-white text-[13.5px] font-semibold hover:bg-neutral-800 transition-colors"
                >
                  {t.detail.proceedWith} {quantity} {t.fleet.cars}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
