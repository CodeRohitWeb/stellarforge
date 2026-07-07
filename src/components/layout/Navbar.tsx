import { Link } from "react-router-dom";
import { useState, useEffect } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { Hammer } from 'lucide-react';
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

  useEffect(() => {
    initAnalytics();
  }, []);

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-surface-700/40 glass">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-400 shadow-lg shadow-brand-500/20 group-hover:shadow-brand-500/40 transition-all">
              <Hammer className="h-4 w-4 text-surface-950" />
            </div>
            <span className="text-lg font-bold tracking-tight text-surface-100 transition-colors">
              StellarForge
            </span>
          </Link>
          
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-surface-400">
            {navLinks.slice(1).map((link) => (
              <Link key={link.href} to={link.href} className="hover:text-surface-100 transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-3">
          <NotificationBell />
          <div className="hidden sm:block">
            <WalletButton />
          </div>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2 text-surface-400 hover:bg-surface-800 hover:text-surface-100 md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="border-t border-surface-700/40 bg-surface-950 px-4 py-4 md:hidden animate-slide-up">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-medium text-surface-300 transition-colors hover:bg-surface-800 hover:text-surface-100"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 border-t border-surface-700/40 pt-4">
            <WalletButton />
          </div>
        </div>
      )}
    </nav>
  );
}
