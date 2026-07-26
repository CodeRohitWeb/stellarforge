import { Link } from "react-router-dom";
import { FiArrowRight, FiCheckCircle, FiLock, FiShield, FiZap, FiUsers, FiTrendingUp, FiCpu, FiGlobe } from 'react-icons/fi';
import { Sparkles, ShieldCheck, Coins, Award } from 'lucide-react';

const stats = [
  { label: 'Total Volume Locked', value: '450,000+ XLM', icon: Coins },
  { label: 'Escrow Success Rate', value: '99.8%', icon: ShieldCheck },
  { label: 'Active Soroban Vaults', value: '1,240+', icon: FiCpu },
  { label: 'Global Freelancers', value: '3,800+', icon: FiGlobe },
];

const steps = [
  {
    icon: FiZap,
    title: 'Post a Gig',
    description: 'Describe the work you need done, select categories, and set budget milestones in XLM or USDC.',
    tag: 'STEP 01',
    color: 'from-purple-500 to-indigo-500',
  },
  {
    icon: FiLock,
    title: 'Escrow Funds',
    description: 'Lock milestone payments into an automated Soroban smart contract vault. Trustless and secure.',
    tag: 'STEP 02',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    icon: FiCheckCircle,
    title: 'Deliver & Release',
    description: 'Review completed milestone deliverables and trigger instant on-chain settlement.',
    tag: 'STEP 03',
    color: 'from-emerald-500 to-teal-500',
  },
];

const features = [
  {
    icon: FiShield,
    title: 'Soroban Escrow Vaults',
    description: 'Gig and Escrow contracts communicate on-chain via Soroban Inter-Contract Calls for atomic releases.',
    highlight: 'Zero Counterparty Risk',
  },
  {
    icon: FiUsers,
    title: 'Milestone Architecture',
    description: 'Deconstruct complex deliverables into verifiable milestones with individual vault releases.',
    highlight: 'Granular Release Controls',
  },
  {
    icon: FiZap,
    title: 'Ledger Reputation',
    description: 'Build non-custodial trust score attestations verified directly on the Stellar blockchain.',
    highlight: 'Immutable Work Credentials',
  },
];

export default function HomePage() {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-surface-700/50 py-24 sm:py-32">
        {/* Glow ambient orbs */}
        <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-brand-500/20 blur-[140px]" />
        <div className="pointer-events-none absolute top-1/4 right-10 h-[350px] w-[350px] rounded-full bg-neon-cyan/15 blur-[120px]" />
        <div className="pointer-events-none absolute bottom-10 left-10 h-[300px] w-[300px] rounded-full bg-neon-fuchsia/10 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            {/* Pill Badge */}
            <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-brand-500/40 bg-brand-500/10 px-5 py-2 text-xs font-extrabold uppercase tracking-widest text-brand-300 shadow-lg shadow-brand-500/10 backdrop-blur-xl">
              <span className="h-2 w-2 rounded-full bg-neon-emerald animate-ping" />
              Powered by Stellar Soroban Contracts
            </div>

            <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl leading-tight">
              Next-Gen Freelancing for the{' '}
              <span className="gradient-text">Decentralized Web</span>
            </h1>

            <p className="mt-8 text-lg leading-relaxed text-surface-300 sm:text-xl font-normal max-w-2xl mx-auto">
              Post freelance gigs, lock escrow into Soroban smart contracts, deliver milestones, and get paid instantly —
              no middleman fees, no delays, total transparency.
            </p>

            <div className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row">
              <Link to="/jobs" className="btn-primary h-14 px-10 text-base shadow-neon-violet">
                Explore All Gigs
                <FiArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/create" className="btn-secondary h-14 px-10 text-base">
                Post a New Gig
              </Link>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="mt-20 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((item) => (
              <div key={item.label} className="card relative overflow-hidden group border-surface-700/60 bg-surface-900/80 hover:border-brand-500/40">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400 group-hover:bg-brand-500/20 group-hover:scale-110 transition-all duration-300">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-2xl font-black text-white tracking-tight">{item.value}</div>
                    <div className="text-xs font-semibold text-surface-400">{item.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-b border-surface-700/50 py-24 relative bg-surface-950/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">How StellarForge Works</h2>
            <p className="mt-3 text-lg text-surface-400 max-w-xl mx-auto">Three simple steps to trustless, automated freelance payments on Stellar.</p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {steps.map((step) => (
              <div key={step.title} className="card-interactive relative group overflow-hidden">
                <div className={`absolute top-0 right-0 h-1.5 w-full bg-gradient-to-r ${step.color}`} />
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-surface-800 to-surface-900 border border-surface-700 text-brand-300 group-hover:scale-110 transition-all">
                  <step.icon className="h-7 w-7" />
                </div>
                <div className="mb-2 text-xs font-extrabold tracking-widest text-brand-400">
                  {step.tag}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-sm leading-relaxed text-surface-300">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="border-b border-surface-700/50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Built for Absolute Trust</h2>
            <p className="mt-3 text-lg text-surface-400">Soroban smart contract features engineered for instant execution.</p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="card border-surface-700/60 bg-surface-900/60 hover:border-neon-cyan/40 hover:shadow-neon-cyan transition-all">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-neon-cyan/10 text-neon-cyan">
                  <feature.icon className="h-6 w-6" />
                </div>
                <span className="inline-block rounded-full bg-neon-cyan/10 px-3 py-1 text-xs font-extrabold text-neon-cyan mb-3">
                  {feature.highlight}
                </span>
                <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-surface-300 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-brand-500/40 bg-gradient-to-r from-surface-900 via-surface-950 to-surface-900 p-10 text-center sm:p-20 shadow-2xl shadow-brand-500/10">
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-64 w-96 bg-brand-500/25 blur-3xl" />
          
          <h2 className="relative text-3xl font-black text-white sm:text-5xl">
            Ready to Forge Your Next Project?
          </h2>
          <p className="relative mt-5 text-lg text-surface-300 max-w-xl mx-auto">
            Connect your Freighter wallet, post your milestones, or bid on open Web3 gigs today.
          </p>
          <div className="relative mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row">
            <Link to="/create" className="btn-primary h-14 px-10 text-base shadow-neon-violet">
              Post a Gig Now
            </Link>
            <Link to="/jobs" className="btn-secondary h-14 px-10 text-base">
              Explore Available Gigs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
