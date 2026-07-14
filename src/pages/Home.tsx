import { Link } from "react-router-dom";
import { FiArrowRight, FiCheckCircle, FiLock, FiShield, FiZap, FiUsers } from 'react-icons/fi';

const steps = [
  {
    icon: FiZap,
    title: 'Post a Gig',
    description: 'Describe the work you need done and set your budget in XLM milestones.',
  },
  {
    icon: FiLock,
    title: 'Escrow Funds',
    description: 'Lock payment in a smart contract vault. Trustless, transparent, and secure.',
  },
  {
    icon: FiCheckCircle,
    title: 'Deliver & Pay',
    description: 'Approve milestones to release funds automatically to the freelancer.',
  },
];

const features = [
  {
    icon: FiShield,
    title: 'Smart Escrow Vaults',
    description: 'Gig and Escrow contracts communicate on-chain via Inter-Contract Calls for secure releases.',
  },
  {
    icon: FiUsers,
    title: 'Milestone Payments',
    description: 'Break complex projects into milestones with individual escrow releases.',
  },
  {
    icon: FiZap,
    title: 'On-Chain Reputation',
    description: 'Build your trust score with verified reviews stored on the Stellar ledger.',
  },
];

export default function HomePage() {
  return (
    <div className="animate-fade-in bg-surface-950">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-surface-700/40">
        {/* Gradient orbs */}
        <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-96 w-96 rounded-full bg-brand-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -top-20 right-1/4 h-64 w-64 rounded-full bg-brand-400/5 blur-3xl" />

        <div className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/5 px-4 py-1.5 text-xs font-medium text-brand-400">
              <span className="h-2 w-2 rounded-full bg-brand-500 animate-pulse" />
              Powered by Stellar Soroban
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-surface-100 sm:text-6xl">
              Forge Your Future on the
              <span className="gradient-text block mt-1">Decentralized Marketplace</span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-surface-400">
              Post freelance gigs, lock escrow in smart contracts, deliver milestones, and get paid instantly —
              no intermediaries, no delays.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/jobs" className="btn-primary h-12 px-8 text-base">
                Browse Gigs
                <FiArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/create" className="btn-secondary h-12 px-8 text-base">
                Post a Gig
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-b border-surface-700/40">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-surface-100 sm:text-3xl">How It Works</h2>
            <p className="mt-2 text-surface-400">Three steps to trustless freelance payments.</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.title} className="card group">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-brand-500/20 bg-brand-500/10 text-brand-400 group-hover:border-brand-500/40 group-hover:bg-brand-500/15 transition-all">
                  <step.icon className="h-6 w-6" />
                </div>
                <div className="mb-2 text-xs font-bold text-brand-500/60">
                  STEP {index + 1}
                </div>
                <h3 className="text-lg font-semibold text-surface-100">{step.title}</h3>
                <p className="mt-2 text-sm text-surface-400">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-b border-surface-700/40 bg-surface-900/20">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-surface-100 sm:text-3xl">Built for Trust</h2>
            <p className="mt-2 text-surface-400">Advanced Soroban features that secure every gig.</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="card">
                <feature.icon className="mb-4 h-5 w-5 text-brand-400" />
                <h3 className="text-base font-semibold text-surface-100">{feature.title}</h3>
                <p className="mt-2 text-sm text-surface-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-brand-500/20 bg-gradient-to-br from-surface-900 to-surface-950 p-8 text-center sm:p-16">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-500/5 via-transparent to-brand-400/5" />
          <h2 className="relative text-2xl font-bold text-surface-100 sm:text-3xl">
            Ready to start forging?
          </h2>
          <p className="relative mt-4 text-surface-400">
            Connect your Stellar wallet and hire talent or find gigs today.
          </p>
          <div className="relative mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/create" className="btn-primary h-12 px-8 text-base">
              Post a Gig
            </Link>
            <Link to="/jobs" className="btn-secondary h-12 px-8 text-base">
              Find Work
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
