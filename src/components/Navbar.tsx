import React, { useState, useRef, useEffect } from 'react';
import { CalendarCheck, ChevronDown, LogOut, Menu, ShoppingBag, User, X } from 'lucide-react';
import { MAX_TOTAL_CARS } from '../data/fleetData';
import { TEXT, useLanguage } from '../i18n/LanguageContext';
import { UserAccount } from '../types';

interface NavbarProps {
  totalCars: number;
  currentUser: UserAccount | null;
  bookingsCount: number;
  onOpenCart: () => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onOpenMyBookings: () => void;
  onLogout: () => void;
}

export const BrandMark: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <rect width="32" height="32" rx="9" fill="#141414" />
    <path
      d="M8.5 11.5L13.5 21.5H15.5L20.5 11.5"
      stroke="white"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M21 11.5H24.5M22.75 11.5V21.5"
      stroke="white"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="23" cy="21.5" r="1.4" fill="#0066FF" />
  </svg>
);

export const Navbar: React.FC<NavbarProps> = ({
  totalCars,
  currentUser,
  bookingsCount,
  onOpenCart,
  onOpenAuth,
  onOpenMyBookings,
  onLogout,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { lang, setLang } = useLanguage();
  const t = TEXT[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const navLinks = [
    { label: t.nav.fleet, href: '#fleet' },
    { label: t.nav.packages, href: '#packages' },
    { label: t.nav.discounts, href: '#discounts' },
    { label: t.nav.reviews, href: '#reviews' },
    { label: t.nav.faq, href: '#faq' },
  ];

  const initials = currentUser
    ? currentUser.name
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : '';

  return (
    <header className="sticky top-0 z-40 px-4 sm:px-6 pt-3 pb-2 no-print">
      <div
        className={`mx-auto max-w-[1200px] h-[58px] px-4 sm:px-5 rounded-full flex items-center justify-between transition-all duration-200 mobbin-nav-glass border ${
          scrolled
            ? 'border-hairline shadow-nav'
            : 'border-hairlineSoft bg-white/80'
        }`}
      >
        {/* Left: Brand */}
        <a href="#top" className="flex items-center gap-2.5 shrink-0 group">
          <BrandMark className="w-7 h-7 transition-transform duration-200 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="font-display font-bold text-[15px] tracking-[-0.02em] text-ink">
              {t.brand}
            </span>
          </div>
        </a>

        {/* Center Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3.5 py-1.5 rounded-full text-[13.5px] font-medium text-inkSoft hover:text-ink hover:bg-surface transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Hindi / English Pill Switcher */}
          <div
            className="hidden sm:inline-flex items-center p-0.5 rounded-full bg-surface border border-hairlineSoft"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`h-7 px-2.5 rounded-full text-[11.5px] font-semibold transition-all ${
                lang === 'en'
                  ? 'bg-white text-ink shadow-sm'
                  : 'text-inkSoft hover:text-ink'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('hi')}
              className={`h-7 px-2.5 rounded-full text-[11.5px] font-semibold transition-all ${
                lang === 'hi'
                  ? 'bg-white text-ink shadow-sm'
                  : 'text-inkSoft hover:text-ink'
              }`}
            >
              हिंदी
            </button>
          </div>

          {/* Fleet Cart Pill */}
          <button
            onClick={onOpenCart}
            className={`relative inline-flex items-center gap-2 h-9 px-3.5 rounded-full text-[13px] font-semibold transition-all border ${
              totalCars > 0
                ? 'bg-ink text-white border-ink hover:bg-neutral-800'
                : 'bg-surface text-ink border-transparent hover:bg-surfaceHover'
            }`}
            aria-label="Open fleet cart"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.nav.fleetBtn}</span>
            <span
              className={`inline-flex items-center justify-center px-1.5 py-0.5 rounded-full text-[11px] font-bold leading-none ${
                totalCars > 0 ? 'bg-electric text-white' : 'bg-white text-ink'
              }`}
            >
              {totalCars}/{MAX_TOTAL_CARS}
            </span>
          </button>

          {/* Auth / User Menu */}
          {currentUser ? (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 h-9 pl-1.5 pr-3 rounded-full border border-hairline bg-white hover:bg-surface transition-colors"
              >
                <span className="w-6 h-6 rounded-full bg-ink text-white text-[11px] font-bold flex items-center justify-center">
                  {initials}
                </span>
                <span className="hidden sm:inline text-[13px] font-medium text-ink max-w-[100px] truncate">
                  {currentUser.name.split(' ')[0]}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-inkSoft" />
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-60 rounded-[18px] bg-white border border-hairline shadow-float p-2 animate-fade-in-up">
                  <div className="px-3 py-2.5 border-b border-hairlineSoft mb-1">
                    <p className="text-[13.5px] font-semibold text-ink truncate">
                      {currentUser.name}
                    </p>
                    <p className="text-[12px] text-inkSoft truncate">{currentUser.email}</p>
                  </div>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenMyBookings();
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-[12px] text-[13.5px] font-medium text-ink hover:bg-surface transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <CalendarCheck className="w-4 h-4 text-electric" />
                      {t.nav.myBookings}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-surface text-[11px] font-semibold text-ink">
                      {bookingsCount}
                    </span>
                  </button>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      onLogout();
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-[12px] text-[13.5px] font-medium text-inkSoft hover:text-red-600 hover:bg-red-50/70 transition-colors mt-0.5"
                  >
                    <LogOut className="w-4 h-4" />
                    {t.nav.logout}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-1.5">
              <button
                onClick={() => onOpenAuth('login')}
                className="h-9 px-3.5 rounded-full text-[13px] font-medium text-inkSoft hover:text-ink hover:bg-surface transition-colors"
              >
                {t.nav.login}
              </button>
              <button
                onClick={() => onOpenAuth('signup')}
                className="h-9 px-4 rounded-full text-[13px] font-semibold bg-ink text-white hover:bg-neutral-800 transition-colors"
              >
                {t.nav.signup}
              </button>
            </div>
          )}

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface text-ink"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden mx-auto max-w-[1200px] mt-2 rounded-[20px] bg-white border border-hairline shadow-float p-3 animate-fade-in-up">
          <div className="flex flex-col gap-1">
            {/* Mobile Language Switcher */}
            <div className="mb-1 p-1 rounded-full bg-surface grid grid-cols-2 gap-1">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`h-8 rounded-full text-[12.5px] font-semibold transition-all ${
                  lang === 'en' ? 'bg-white text-ink shadow-sm' : 'text-inkSoft'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLang('hi')}
                className={`h-8 rounded-full text-[12.5px] font-semibold transition-all ${
                  lang === 'hi' ? 'bg-white text-ink shadow-sm' : 'text-inkSoft'
                }`}
              >
                हिंदी
              </button>
            </div>

            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3.5 py-2.5 rounded-[12px] text-[14px] font-medium text-ink hover:bg-surface"
              >
                {link.label}
              </a>
            ))}
            {currentUser ? (
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenMyBookings();
                }}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-[12px] text-[14px] font-medium text-ink bg-surface mt-1"
              >
                <span className="flex items-center gap-2">
                  <CalendarCheck className="w-4 h-4 text-electric" />
                  {t.nav.myBookings}
                </span>
                <span className="text-[12px] font-bold">{bookingsCount}</span>
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-2 mt-1 border-t border-hairlineSoft">
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth('login');
                  }}
                  className="h-10 rounded-full text-[13.5px] font-medium bg-surface text-ink"
                >
                  {t.nav.login}
                </button>
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth('signup');
                  }}
                  className="h-10 rounded-full text-[13.5px] font-semibold bg-ink text-white flex items-center justify-center gap-1.5"
                >
                  <User className="w-3.5 h-3.5" />
                  {t.nav.signup}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
