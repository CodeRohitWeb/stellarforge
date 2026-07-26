import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { Sparkles } from 'lucide-react';
import WalletButton from '@/components/wallet/WalletButton';
import NotificationBell from '@/components/layout/NotificationBell';
import { initAnalytics } from '@/lib/analytics';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/jobs', label: 'Browse Gigs' },
  { href: '/create', label: 'Post a Gig' },
  { href: '/dashboard', label: 'Dashboard' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    initAnalytics();
  }, []);

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-surface-700/50 glass">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-10">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-600 via-brand-500 to-amber-400 shadow-lg shadow-brand-500/25 group-hover:scale-105 group-hover:shadow-brand-500/40 transition-all duration-300">
              <Sparkles className="h-5 w-5 text-surface-950 animate-pulse" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-white group-hover:text-brand-300 transition-colors">
              Stellar<span className="text-brand-400">Forge</span>
            </span>
          </Link>
          
          <div className="hidden md:flex items-center gap-1 bg-surface-900/60 p-1.5 rounded-2xl border border-surface-700/40">
            {navLinks.slice(1).map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-brand-500/20 text-brand-300 border border-brand-500/40 shadow-sm'
                      : 'text-surface-400 hover:text-surface-100 hover:bg-surface-800/50'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-4">
          <NotificationBell />
          <div className="hidden sm:block">
            <WalletButton />
          </div>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-xl p-2.5 text-surface-400 hover:bg-surface-800 hover:text-surface-100 md:hidden border border-surface-700/50"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="border-t border-surface-700/50 bg-surface-950/95 px-4 py-5 md:hidden animate-slide-up backdrop-blur-2xl">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm font-bold transition-all ${
                    isActive
                      ? 'bg-brand-500/20 text-brand-300 border border-brand-500/40'
                      : 'text-surface-300 hover:bg-surface-800 hover:text-surface-100'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
          <div className="mt-5 border-t border-surface-700/50 pt-5">
            <WalletButton />
          </div>
        </div>
      )}
    </nav>
  );
}
