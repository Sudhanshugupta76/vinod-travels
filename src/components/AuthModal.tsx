import React, { useState } from 'react';
import { Eye, EyeOff, Sparkles, X } from 'lucide-react';
import { DEMO_USER } from '../utils/storage';
import { AuthModalMode, UserAccount } from '../types';
import { BrandMark } from './Navbar';

interface AuthModalProps {
  isOpen: boolean;
  initialMode: AuthModalMode;
  onClose: () => void;
  onLogin: (email: string, password: string) => string | null;
  onSignup: (payload: Omit<UserAccount, 'id' | 'joinedAt'>) => string | null;
  onQuickDemoLogin: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode,
  onClose,
  onLogin,
  onSignup,
  onQuickDemoLogin,
}) => {
  const [mode, setMode] = useState<AuthModalMode>(initialMode);
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  React.useEffect(() => {
    setMode(initialMode);
    setError('');
  }, [initialMode, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'login') {
      const err = onLogin(email.trim(), password);
      if (err) setError(err);
    } else {
      if (name.trim().length < 2) {
        setError('Please enter your full name.');
        return;
      }
      if (phone.trim().length < 10) {
        setError('Please enter a valid 10-digit phone number.');
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }
      const err = onSignup({
        name: name.trim(),
        phone: phone.trim(),
        city: city.trim() || 'India',
        email: email.trim().toLowerCase(),
        password,
      });
      if (err) setError(err);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm animate-fade-in-up"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[440px] rounded-[28px] bg-white border border-hairline shadow-float p-6 sm:p-7 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-surface hover:bg-surfaceHover flex items-center justify-center text-ink"
          aria-label="Close auth modal"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2.5 mb-5">
          <BrandMark className="w-8 h-8" />
          <span className="font-display font-bold text-[17px] text-ink">Vinod Travels</span>
        </div>

        <h3 className="font-display font-bold text-[24px] text-ink leading-tight">
          {mode === 'login' ? 'Welcome back' : 'Create your account'}
        </h3>
        <p className="mt-1 text-[13.5px] text-inkSoft">
          {mode === 'login'
            ? 'Sign in to view all your car bookings, invoices, and saved fleets.'
            : 'Register once to self-book up to 30 cars and track every event.'}
        </p>

        {/* Pill Mode Switcher */}
        <div className="mt-5 p-1 rounded-full bg-surface grid grid-cols-2 gap-1">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`h-9 rounded-full text-[13px] font-semibold transition-all ${
              mode === 'login' ? 'bg-white text-ink shadow-sm' : 'text-inkSoft'
            }`}
          >
            Log in
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setError('');
            }}
            className={`h-9 rounded-full text-[13px] font-semibold transition-all ${
              mode === 'signup' ? 'bg-white text-ink shadow-sm' : 'text-inkSoft'
            }`}
          >
            Sign up
          </button>
        </div>

        {/* 1-Click Demo Login Helper */}
        {mode === 'login' && (
          <button
            type="button"
            onClick={onQuickDemoLogin}
            className="mt-4 w-full rounded-[14px] bg-blue-50/75 hover:bg-blue-50 border border-blue-200/80 px-3.5 py-2.5 flex items-center justify-between text-left transition-colors"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-electric shrink-0" />
              <div>
                <p className="text-[12.5px] font-semibold text-ink">
                  Try demo account instantly
                </p>
                <p className="text-[11px] text-inkSoft">
                  {DEMO_USER.email} · 2 sample bookings loaded
                </p>
              </div>
            </div>
            <span className="text-[12px] font-semibold text-electric shrink-0">Use →</span>
          </button>
        )}

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          {error && (
            <div className="p-3 rounded-[12px] bg-red-50 border border-red-200 text-[12.5px] text-red-700 font-medium">
              {error}
            </div>
          )}

          {mode === 'signup' && (
            <>
              <div>
                <label className="block text-[12px] font-semibold text-ink mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full h-11 px-3.5 rounded-[14px] bg-surface text-[14px] outline-none focus:ring-2 focus:ring-ink/15 focus:bg-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[12px] font-semibold text-ink mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98765 43210"
                    className="w-full h-11 px-3.5 rounded-[14px] bg-surface text-[14px] outline-none focus:ring-2 focus:ring-ink/15 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-ink mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Your city"
                    className="w-full h-11 px-3.5 rounded-[14px] bg-surface text-[14px] outline-none focus:ring-2 focus:ring-ink/15 focus:bg-white"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-[12px] font-semibold text-ink mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full h-11 px-3.5 rounded-[14px] bg-surface text-[14px] outline-none focus:ring-2 focus:ring-ink/15 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-[12px] font-semibold text-ink mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-11 pl-3.5 pr-10 rounded-[14px] bg-surface text-[14px] outline-none focus:ring-2 focus:ring-ink/15 focus:bg-white"
              />
              <button
                type="button"
                onClick={() => setShowPass((p) => !p)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-inkSoft hover:text-ink"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="mt-2 w-full h-11 rounded-full bg-ink text-white text-[14px] font-semibold hover:bg-neutral-800 transition-colors"
          >
            {mode === 'login' ? 'Log in to Vinod Travels' : 'Create account'}
          </button>
        </form>
      </div>
    </div>
  );
};
