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
import { BULK_DISCOUNT_TIERS, BUSINESS_CONTACT, FAQS, TESTIMONIALS } from '../data/fleetData';
import { TEXT, useLanguage } from '../i18n/LanguageContext';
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
  const { lang } = useLanguage();
  const t = TEXT[lang];
  const whyIcons = [BadgeCheck, Users, ShieldCheck, ReceiptIndianRupee, CalendarClock, Headphones];

  const whatsappMsg =
    lang === 'hi'
      ? 'नमस्ते विनोद ट्रैवल्स, मुझे शादी/पार्टी के लिए गाड़ियाँ बुक करनी हैं।'
      : 'Hello Vinod Travels, I want to book cars for an event.';

  return (
    <>
      {/* Bulk Discounts Tier Section */}
      <section id="discounts" className="py-16 sm:py-22 px-4 sm:px-6 bg-white">
        <div className="mx-auto max-w-[1200px]">
          <div className="max-w-[620px] mb-10">
            <h2 className="font-display font-bold text-[32px] sm:text-[42px] leading-[1.08] text-ink">
              {t.info.discountsHeading}
            </h2>
            <p className="mt-3 text-[15.5px] text-inkSoft">
              {t.info.discountsSub}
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
                      {tier.minCars}–{tier.maxCars} {t.fleet.cars}
                    </span>
                    {isActive && (
                      <span className="px-2 py-0.5 rounded-full bg-electric text-white text-[10.5px] font-bold">
                        {t.info.active}
                      </span>
                    )}
                  </div>
                  <p className="font-display font-bold text-[32px] text-ink leading-none">
                    {tier.percent === 0 ? '0%' : `${tier.percent}% ${t.fleet.off.toUpperCase()}`}
                  </p>
                  <p className="mt-2.5 text-[13px] text-inkSoft">
                    {tier.percent === 0 ? t.info.standardDesc : t.info.bulkDesc}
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
              {t.info.stepsHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {t.info.steps.map((item) => (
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
              {t.info.whyHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {t.info.why.map((feat, idx) => {
              const Icon = whyIcons[idx];
              return (
                <div
                  key={feat.title}
                  className="rounded-[22px] bg-surface/65 border border-hairlineSoft p-6"
                >
                  <div className="w-10 h-10 rounded-[14px] bg-white border border-hairlineSoft flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-ink" />
                  </div>
                  <h3 className="font-display font-bold text-[17.5px] text-ink">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-inkSoft">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Customer Reviews (Mobbin Proof Wall Style) */}
      <section id="reviews" className="py-16 sm:py-22 px-4 sm:px-6 bg-subtle border-y border-hairlineSoft">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display font-bold text-[32px] sm:text-[42px] leading-[1.08] text-ink">
                {t.info.reviewsHeading}
              </h2>
              <p className="mt-2 text-[15.5px] text-inkSoft">
                {t.info.reviewsSub}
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
            {TESTIMONIALS.map((item) => (
              <div
                key={item.name}
                className="rounded-[22px] bg-white border border-hairline p-6 flex flex-col justify-between"
              >
                <p className="text-[15.5px] leading-relaxed text-ink">“{item.quote}”</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-surface border border-hairlineSoft flex items-center justify-center text-[13px] font-bold text-ink">
                    {item.initials}
                  </div>
                  <div>
                    <p className="text-[14px] font-bold text-ink leading-tight">
                      {item.name}
                    </p>
                    <p className="text-[12.5px] text-inkSoft">{item.event}</p>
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
              {t.info.faqHeading}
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
            {t.info.ctaEyebrow}
          </p>
          <h2 className="font-display font-bold text-[32px] sm:text-[48px] leading-[1.08] max-w-[720px] mx-auto">
            {t.info.ctaHeading}
          </h2>
          <p className="mt-4 text-[15.5px] text-white/75 max-w-[540px] mx-auto">
            {t.info.ctaSub}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={onScrollFleet}
              className="h-12 px-7 rounded-full bg-white text-ink text-[14.5px] font-semibold hover:bg-neutral-100 transition-colors"
            >
              {t.info.ctaPrimary}
            </button>
            <button
              onClick={() => onOpenAuth('signup')}
              className="h-12 px-7 rounded-full bg-white/10 text-white border border-white/20 text-[14.5px] font-semibold hover:bg-white/15 transition-colors"
            >
              {t.info.ctaSecondary}
            </button>
          </div>

          <div className="mt-8 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[13.5px] text-white/75">
            <a
              href={`tel:${BUSINESS_CONTACT.phoneIntl}`}
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-blue-400" />
              {BUSINESS_CONTACT.phoneDisplay}
            </a>
            <a
              href={BUSINESS_CONTACT.whatsappUrl(whatsappMsg)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-blue-400" />
              {t.info.whatsappDispatch} ({BUSINESS_CONTACT.phoneRaw})
            </a>
            <a
              href={`mailto:${BUSINESS_CONTACT.email}`}
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-blue-400" />
              {BUSINESS_CONTACT.email}
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-400" />
              {t.info.availableNote}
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
              {t.brand}
            </span>
            <span className="text-[12.5px] text-inkSoft">
              · {t.info.footerTagline}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-[13px] text-inkSoft">
            <a href="#fleet" className="hover:text-ink transition-colors">
              {t.nav.fleet}
            </a>
            <a href="#packages" className="hover:text-ink transition-colors">
              {t.nav.packages}
            </a>
            <a href="#discounts" className="hover:text-ink transition-colors">
              {t.nav.discounts}
            </a>
            <a href="#reviews" className="hover:text-ink transition-colors">
              {t.nav.reviews}
            </a>
            <a href="#faq" className="hover:text-ink transition-colors">
              {t.nav.faq}
            </a>
          </div>
          <p className="text-[12.5px] text-inkSoft">
            © {new Date().getFullYear()} {t.brand}. {t.info.rights}
          </p>
        </div>
      </footer>
    </>
  );
};
