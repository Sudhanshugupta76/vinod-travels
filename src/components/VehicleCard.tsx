import React from 'react';
import { Briefcase, Fuel, Minus, Plus, Star, Users } from 'lucide-react';
import { TEXT, useLanguage } from '../i18n/LanguageContext';
import { TripType, Vehicle } from '../types';
import { formatINR } from '../utils/storage';

interface VehicleCardProps {
  vehicle: Vehicle;
  quantity: number;
  tripType: TripType;
  remainingFleetSlots: number;
  onAdd: (vehicleId: string) => void;
  onIncrement: (vehicleId: string) => void;
  onDecrement: (vehicleId: string) => void;
  onOpenDetail: (vehicle: Vehicle) => void;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({
  vehicle,
  quantity,
  tripType,
  remainingFleetSlots,
  onAdd,
  onIncrement,
  onDecrement,
  onOpenDetail,
}) => {
  const { lang } = useLanguage();
  const t = TEXT[lang];
  const isWedding = tripType === 'wedding';
  const displayDayRate = isWedding ? vehicle.weddingPackageRate : vehicle.pricePerDay;
  const maxForCar = Math.min(vehicle.availableUnits, quantity + remainingFleetSlots);
  const canIncrement = quantity < maxForCar;

  return (
    <article
      className={`group rounded-[22px] bg-white border transition-all duration-200 overflow-hidden flex flex-col ${
        quantity > 0
          ? 'border-ink ring-1 ring-ink/10 shadow-card'
          : 'border-hairline hover:border-neutral-300'
      }`}
    >
      {/* Top Studio Image Container (#F3F3F3 Mobbin well) */}
      <div
        onClick={() => onOpenDetail(vehicle)}
        className="relative aspect-[16/10] bg-surface overflow-hidden cursor-pointer"
      >
        <img
          src={vehicle.image}
          alt={vehicle.name}
          className="w-full h-full object-cover studio-car-img"
        />

        {/* Subtle Top Pills */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 pointer-events-none">
          {vehicle.primaryBadge ? (
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md ${
                vehicle.isFlagship
                  ? 'bg-ink text-white'
                  : 'bg-white/90 text-ink border border-hairlineSoft'
              }`}
            >
              {vehicle.primaryBadge}
            </span>
          ) : (
            <span />
          )}

          <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/90 backdrop-blur-md text-inkSoft border border-hairlineSoft">
            {vehicle.availableUnits} {t.fleet.ready}
          </span>
        </div>

        {/* Selected indicator chip */}
        {quantity > 0 && (
          <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-electric text-white text-[11px] font-bold shadow-sm">
            {quantity} {t.fleet.inYourFleet}
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <div>
            <button
              onClick={() => onOpenDetail(vehicle)}
              className="text-left font-display font-bold text-[17px] leading-snug text-ink hover:text-electric transition-colors"
            >
              {vehicle.name}
            </button>
            <div className="mt-0.5 flex items-center gap-2 text-[12.5px] text-inkSoft">
              <span>{vehicle.modelYear}</span>
              <span className="text-inkFaint">·</span>
              <span className="inline-flex items-center gap-1">
                <span
                  className="w-2.5 h-2.5 rounded-full border border-black/15"
                  style={{ backgroundColor: vehicle.colorHex }}
                />
                {vehicle.colorName}
              </span>
            </div>
          </div>

          <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface text-[12px] font-semibold text-ink shrink-0">
            <Star className="w-3 h-3 fill-ink text-ink" />
            {vehicle.rating.toFixed(1)}
          </div>
        </div>

        {/* Compact Specs Row */}
        <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface text-[11.5px] font-medium text-ink">
            <Users className="w-3 h-3 text-inkSoft" />
            {vehicle.seats} {t.fleet.seats}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface text-[11.5px] font-medium text-ink">
            <Briefcase className="w-3 h-3 text-inkSoft" />
            {vehicle.luggage} {t.fleet.bags}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface text-[11.5px] font-medium text-ink">
            <Fuel className="w-3 h-3 text-inkSoft" />
            {vehicle.fuel}
          </span>
        </div>

        {/* Pricing + Action Footer */}
        <div className="mt-auto pt-4 border-t border-hairlineSoft flex items-center justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="font-display font-bold text-[19px] text-ink">
                {formatINR(displayDayRate)}
              </span>
              <span className="text-[12px] text-inkSoft">
                {isWedding ? t.fleet.eventDay : t.fleet.perDay}
              </span>
            </div>
            <p className="text-[11.5px] text-inkSoft">
              {t.fleet.outstationLabel}: ₹{vehicle.pricePerKm}/km
            </p>
          </div>

          {quantity === 0 ? (
            <button
              onClick={() => onAdd(vehicle.id)}
              disabled={remainingFleetSlots <= 0}
              className={`h-9 px-4 rounded-full text-[13px] font-semibold inline-flex items-center gap-1.5 transition-all ${
                remainingFleetSlots <= 0
                  ? 'bg-surface text-inkFaint cursor-not-allowed'
                  : 'bg-ink text-white hover:bg-neutral-800'
              }`}
            >
              <Plus className="w-3.5 h-3.5" />
              {t.fleet.addCar}
            </button>
          ) : (
            <div className="inline-flex items-center h-9 rounded-full bg-ink text-white p-0.5">
              <button
                onClick={() => onDecrement(vehicle.id)}
                className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"
                aria-label={`Remove one ${vehicle.name}`}
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center text-[13px] font-bold tabular-nums">
                {quantity}
              </span>
              <button
                onClick={() => onIncrement(vehicle.id)}
                disabled={!canIncrement}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                  canIncrement ? 'hover:bg-white/15' : 'opacity-35 cursor-not-allowed'
                }`}
                aria-label={`Add one more ${vehicle.name}`}
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
