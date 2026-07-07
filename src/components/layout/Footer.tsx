import { Link } from "react-router-dom";
import { FiGithub, FiTwitter } from 'react-icons/fi';
import { Hammer } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-surface-700/40 bg-surface-950 py-16 text-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-400">
                <Hammer className="h-3.5 w-3.5 text-surface-950" />
              </div>
              <span className="font-bold text-surface-100 tracking-tight text-lg">StellarForge</span>
            </div>
            <p className="text-surface-400 max-w-sm">
              The decentralized freelance marketplace. Post gigs, deliver quality work, and get paid instantly — all secured by Stellar Soroban smart contracts.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a href="#" className="text-surface-400 hover:text-brand-400 transition-colors">
                <FiGithub className="h-5 w-5" />
              </a>
              <a href="#" className="text-surface-400 hover:text-brand-400 transition-colors">
                <FiTwitter className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-surface-100 mb-4">Platform</h3>
            <ul className="space-y-3">
              <li><Link to="/jobs" className="text-surface-400 hover:text-brand-400 transition-colors">Browse Gigs</Link></li>
              <li><Link to="/create" className="text-surface-400 hover:text-brand-400 transition-colors">Post a Gig</Link></li>
              <li><Link to="/dashboard" className="text-surface-400 hover:text-brand-400 transition-colors">Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-surface-100 mb-4">Resources</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-surface-400 hover:text-brand-400 transition-colors">Documentation</a></li>
              <li><a href="#" className="text-surface-400 hover:text-brand-400 transition-colors">Smart Contracts</a></li>
              <li><a href="#" className="text-surface-400 hover:text-brand-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-surface-700/40 flex flex-col md:flex-row items-center justify-between gap-4 text-surface-500">
          <p>© {new Date().getFullYear()} StellarForge. All rights reserved.</p>
          <p>Built on the Stellar network.</p>
        </div>
      </div>
    </footer>
  );
}
