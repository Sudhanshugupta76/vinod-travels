import React, { useState } from 'react';
import {
  BadgeCheck,
  CalendarClock,
  ChevronDown,
  Headphones,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ReceiptIndianRupee,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react';
import { BULK_DISCOUNT_TIERS, FAQS, TESTIMONIALS } from '../data/fleetData';
import { BrandMark } from './Navbar';

interface InfoSectionsProps {
  currentCarsCount: number;
  onScrollFleet: () => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
}

export const InfoSections: React.FC<InfoSectionsProps> = ({
  currentCarsCount,
  onScrollFleet,
  onOpenAuth,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* Bulk Discounts Tier Section */}
      <section id="discounts" className="py-16 sm:py-22 px-4 sm:px-6 bg-white">
        <div className="mx-auto max-w-[1200px]">
          <div className="max-w-[620px] mb-10">
            <h2 className="font-display font-bold text-[32px] sm:text-[42px] leading-[1.08] text-ink">
              The more cars you book, the more you save.
            </h2>
            <p className="mt-3 text-[15.5px] text-inkSoft">
              No coupon codes or haggling. Bulk discounts automatically apply inside your
              Fleet Cart whenever you combine Ertiga and other cars.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BULK_DISCOUNT_TIERS.map((tier) => {
              const isActive =
                currentCarsCount >= tier.minCars && currentCarsCount <= tier.maxCars;
              return (
                <div
                  key={tier.label}
                  className={`rounded-[22px] p-5 border transition-all ${
                    isActive
                      ? 'border-electric bg-blue-50/40 ring-1 ring-electric/20'
                      : 'border-hairline bg-surface/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[12.5px] font-semibold text-inkSoft">
                      {tier.minCars}–{tier.maxCars} Cars
                    </span>
                    {isActive && (
                      <span className="px-2 py-0.5 rounded-full bg-electric text-white text-[10.5px] font-bold">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="font-display font-bold text-[32px] text-ink leading-none">
                    {tier.percent === 0 ? '0%' : `${tier.percent}% OFF`}
                  </p>
                  <p className="mt-2.5 text-[13px] text-inkSoft">
                    {tier.percent === 0
                      ? 'Transparent per-day & per-km rates for small family trips.'
                      : `Automatic savings across all rental & decor items in your booking.`}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 sm:px-6 bg-subtle border-y border-hairlineSoft">
        <div className="mx-auto max-w-[1200px]">
          <div className="text-center max-w-[560px] mx-auto mb-12">
            <h2 className="font-display font-bold text-[32px] sm:text-[40px] leading-[1.1] text-ink">
              Book your fleet in 4 simple steps.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                step: '01',
                title: 'Choose your occasion',
                desc: 'Pick Wedding/Baraat, Party, Outstation, Airport, Local, or Corporate dates.',
              },
              {
                step: '02',
                title: 'Mix up to 30 cars',
                desc: 'Combine Ertiga with Innova Crysta, Dzire, Scorpio-N, or Tempo Traveller.',
              },
              {
                step: '03',
                title: 'Customize decor & details',
                desc: 'Add satin ribbons or floral bridal styling and confirm your pickup venue.',
              },
              {
                step: '04',
                title: 'Track in My Bookings',
                desc: 'Log in anytime to inspect car counts, download invoices, or rebook fast.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-[22px] bg-white border border-hairline p-6"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface text-[12.5px] font-bold text-ink mb-4">
                  {item.step}
                </span>
                <h3 className="font-display font-bold text-[18px] text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-inkSoft">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Vinod Travels */}
      <section className="py-16 sm:py-22 px-4 sm:px-6 bg-white">
        <div className="mx-auto max-w-[1200px]">
          <div className="max-w-[580px] mb-10">
            <h2 className="font-display font-bold text-[32px] sm:text-[42px] leading-[1.08] text-ink">
              Built for weddings, parties, and zero last-minute stress.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                icon: BadgeCheck,
                title: 'Ertiga-First Matched Fleet',
                desc: 'Well-maintained Pearl Arctic White Maruti Suzuki Ertigas ready in coordinated convoys so your wedding photos look crisp.',
              },
              {
                icon: Users,
                title: 'Book 1 to 30 Cars Together',
                desc: 'No juggling 5 different vendors. Manage your entire baraat or corporate guest list from one clean cart and invoice.',
              },
              {
                icon: ShieldCheck,
                title: 'Verified Uniformed Chauffeurs',
                desc: 'Polite, highway-experienced drivers trained for late-night parties, bridal timing, and VIP family etiquette.',
              },
              {
                icon: ReceiptIndianRupee,
                title: 'Honest, Transparent Pricing',
                desc: 'Upfront per-day, wedding package, and per-km fares with automatic bulk discounts and zero hidden surprises.',
              },
              {
                icon: CalendarClock,
                title: 'Dedicated Event Coordinator',
                desc: 'Orders with 10+ cars get a Vinod Travels supervisor to align arrival times, venue parking, and backup cars.',
              },
              {
                icon: Headphones,
                title: '24/7 Dispatch Support',
                desc: 'Need an extra Ertiga at midnight or delayed flight pickup? Call or WhatsApp our dispatch desk anytime.',
              },
            ].map((feat) => (
              <div
                key={feat.title}
                className="rounded-[22px] bg-surface/65 border border-hairlineSoft p-6"
              >
                <div className="w-10 h-10 rounded-[14px] bg-white border border-hairlineSoft flex items-center justify-center mb-4">
                  <feat.icon className="w-5 h-5 text-ink" />
                </div>
                <h3 className="font-display font-bold text-[17.5px] text-ink">
                  {feat.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-inkSoft">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews (Mobbin Proof Wall Style) */}
      <section id="reviews" className="py-16 sm:py-22 px-4 sm:px-6 bg-subtle border-y border-hairlineSoft">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display font-bold text-[32px] sm:text-[42px] leading-[1.08] text-ink">
                Trusted by families &amp; event hosts.
              </h2>
              <p className="mt-2 text-[15.5px] text-inkSoft">
                4.9 average rating across wedding convoys, receptions, and outstation tours.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-hairline text-[13px] font-semibold text-ink shrink-0">
              <div className="flex -space-x-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-ink text-ink" />
                ))}
              </div>
              <span className="ml-1">4.9 / 5.0</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="rounded-[22px] bg-white border border-hairline p-6 flex flex-col justify-between"
              >
                <p className="text-[15.5px] leading-relaxed text-ink">“{t.quote}”</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-surface border border-hairlineSoft flex items-center justify-center text-[13px] font-bold text-ink">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-[14px] font-bold text-ink leading-tight">
                      {t.name}
                    </p>
                    <p className="text-[12.5px] text-inkSoft">{t.event}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="py-16 sm:py-22 px-4 sm:px-6 bg-white">
        <div className="mx-auto max-w-[820px]">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-[32px] sm:text-[40px] leading-[1.1] text-ink">
              Frequently asked questions.
            </h2>
          </div>

          <div className="divide-y divide-hairline border-y border-hairline">
            {FAQS.map((faq, idx) => {
              const open = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display font-semibold text-[16.5px] text-ink">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-inkSoft shrink-0 transition-transform duration-200 ${
                        open ? 'rotate-180 text-ink' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <p className="pb-5 text-[14.5px] leading-relaxed text-inkSoft pr-8">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dark Monochrome CTA Banner (Classic Mobbin closer) */}
      <section className="px-4 sm:px-6 pb-16 bg-white">
        <div className="mx-auto max-w-[1200px] rounded-[28px] bg-ink text-white px-6 py-12 sm:p-16 text-center">
          <p className="text-[12.5px] font-semibold uppercase tracking-widest text-blue-400 mb-3">
            Vinod Travels · Direct Fleet Booking
          </p>
          <h2 className="font-display font-bold text-[32px] sm:text-[48px] leading-[1.06] max-w-[700px] mx-auto">
            Ready to lock your Ertiga &amp; wedding convoy?
          </h2>
          <p className="mt-4 text-[15.5px] text-white/75 max-w-[540px] mx-auto">
            Reserve 1 car or up to 30 cars online in minutes. Create a free account to
            manage every trip and invoice anytime.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={onScrollFleet}
              className="h-12 px-7 rounded-full bg-white text-ink text-[14.5px] font-semibold hover:bg-neutral-100 transition-colors"
            >
              Build your fleet now
            </button>
            <button
              onClick={() => onOpenAuth('signup')}
              className="h-12 px-7 rounded-full bg-white/10 text-white border border-white/20 text-[14.5px] font-semibold hover:bg-white/15 transition-colors"
            >
              Create free account
            </button>
          </div>

          <div className="mt-8 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[13.5px] text-white/75">
            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-blue-400" />
              +91 98765 43210
            </a>
            <a
              href="https://wa.me/919876543210?text=Hello%20Vinod%20Travels%2C%20I%20want%20to%20book%20cars%20for%20an%20event."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-blue-400" />
              WhatsApp Dispatch
            </a>
            <a
              href="mailto:booking@vinodtravels.in"
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-blue-400" />
              booking@vinodtravels.in
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-400" />
              Available 24/7 for Wedding &amp; Outstation
            </span>
          </div>
        </div>
      </section>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-hairlineSoft bg-white py-10 px-4 sm:px-6 no-print">
        <div className="mx-auto max-w-[1200px] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <BrandMark className="w-6 h-6" />
            <span className="font-display font-bold text-[14.5px] text-ink">
              Vinod Travels
            </span>
            <span className="text-[12.5px] text-inkSoft">
              · Ertiga &amp; Bulk Car Booking
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-[13px] text-inkSoft">
            <a href="#fleet" className="hover:text-ink transition-colors">
              Fleet
            </a>
            <a href="#packages" className="hover:text-ink transition-colors">
              Packages
            </a>
            <a href="#discounts" className="hover:text-ink transition-colors">
              Discounts
            </a>
            <a href="#reviews" className="hover:text-ink transition-colors">
              Reviews
            </a>
            <a href="#faq" className="hover:text-ink transition-colors">
              FAQ
            </a>
          </div>
          <p className="text-[12.5px] text-inkSoft">
            © {new Date().getFullYear()} Vinod Travels. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
};
