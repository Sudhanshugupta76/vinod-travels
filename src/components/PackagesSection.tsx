import React from 'react';
import { ArrowRight, Check, Layers, Sparkles } from 'lucide-react';
import { EVENT_PACKAGES, VEHICLES } from '../data/fleetData';
import { EventPackage } from '../types';
import { formatINR } from '../utils/storage';

interface PackagesSectionProps {
  onSelectPackage: (pkg: EventPackage) => void;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({ onSelectPackage }) => {
  return (
    <section id="packages" className="py-16 sm:py-22 px-4 sm:px-6 bg-subtle border-y border-hairlineSoft">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-[580px]">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-hairline text-[12px] font-semibold text-ink mb-3">
              <Sparkles className="w-3.5 h-3.5 text-electric" />
              Ready-made Shadi &amp; Party Fleets
            </div>
            <h2 className="font-display font-bold text-[32px] sm:text-[42px] leading-[1.08] text-ink">
              Pre-built convoys, ready in one click.
            </h2>
            <p className="mt-3 text-[15.5px] text-inkSoft">
              Start with our most booked wedding and party combinations, then adjust any
              car count up to 30 vehicles inside your Fleet Cart.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-inkSoft shrink-0">
            <Layers className="w-4 h-4 text-ink" />
            All packages include uniformed drivers
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {EVENT_PACKAGES.map((pkg, idx) => {
            const isHero = idx === 0;
            const dailyEstimate = pkg.items.reduce((sum, item) => {
              const v = VEHICLES.find((veh) => veh.id === item.vehicleId);
              if (!v) return sum;
              return sum + v.weddingPackageRate * item.quantity;
            }, 0);
            const discountedEstimate = Math.round(
              dailyEstimate * (1 - pkg.discountPercent / 100)
            );

            return (
              <div
                key={pkg.id}
                className={`rounded-[24px] p-6 flex flex-col border transition-all ${
                  isHero
                    ? 'bg-ink text-white border-ink shadow-float'
                    : 'bg-white text-ink border-hairline hover:border-neutral-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`px-3 py-1 rounded-full text-[11.5px] font-semibold ${
                      isHero ? 'bg-white/15 text-white' : 'bg-surface text-ink'
                    }`}
                  >
                    {pkg.hindiTag}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11.5px] font-bold ${
                      isHero
                        ? 'bg-electric text-white'
                        : 'bg-blue-50 text-electric border border-blue-200/60'
                    }`}
                  >
                    {pkg.badge}
                  </span>
                </div>

                <h3 className="font-display font-bold text-[24px] leading-tight">
                  {pkg.title}
                </h3>
                <p
                  className={`mt-2 text-[14px] leading-relaxed ${
                    isHero ? 'text-white/75' : 'text-inkSoft'
                  }`}
                >
                  {pkg.subtitle}
                </p>

                {/* Fleet Composition Chips */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {pkg.items.map((item) => {
                    const v = VEHICLES.find((veh) => veh.id === item.vehicleId);
                    if (!v) return null;
                    return (
                      <span
                        key={item.vehicleId}
                        className={`px-2.5 py-1 rounded-full text-[11.5px] font-medium ${
                          isHero
                            ? 'bg-white/10 text-white/95'
                            : 'bg-surface text-ink'
                        }`}
                      >
                        {item.quantity}× {v.name.replace('Maruti Suzuki ', '').replace('Toyota ', '').replace('Mahindra ', '').replace('Force ', '')}
                      </span>
                    );
                  })}
                </div>

                {/* Features List */}
                <ul className="mt-5 space-y-2 flex-1">
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className={`flex items-start gap-2 text-[13px] ${
                        isHero ? 'text-white/85' : 'text-inkSoft'
                      }`}
                    >
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isHero ? 'text-blue-400' : 'text-electric'
                        }`}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Price + Action */}
                <div
                  className={`mt-6 pt-5 border-t flex items-center justify-between gap-3 ${
                    isHero ? 'border-white/15' : 'border-hairlineSoft'
                  }`}
                >
                  <div>
                    <p
                      className={`text-[11px] font-medium uppercase tracking-wide ${
                        isHero ? 'text-white/60' : 'text-inkSoft'
                      }`}
                    >
                      {pkg.totalCars} Cars · Est. / event day
                    </p>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display font-bold text-[22px] tabular-nums">
                        {formatINR(discountedEstimate)}
                      </span>
                      <span
                        className={`text-[12px] line-through tabular-nums ${
                          isHero ? 'text-white/45' : 'text-inkFaint'
                        }`}
                      >
                        {formatINR(dailyEstimate)}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onSelectPackage(pkg)}
                  className={`mt-4 w-full h-11 rounded-full text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 transition-all ${
                    isHero
                      ? 'bg-white text-ink hover:bg-neutral-100'
                      : 'bg-ink text-white hover:bg-neutral-800'
                  }`}
                >
                  Load {pkg.totalCars} cars into cart
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
