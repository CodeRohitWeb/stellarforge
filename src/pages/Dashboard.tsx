import { useWallet } from '@/hooks/useWallet';
import { useJobs } from '@/hooks/useJobs';
import { useContractEvents } from '@/hooks/useContractEvents';
import { useReputation } from '@/hooks/useReputation';
import { stellar } from '@/lib/stellar';
import { GIG_CONTRACT_ID } from '@/lib/constants';
import JobCard from '@/components/jobs/JobCard';
import ActivityFeed from '@/components/dashboard/ActivityFeed';
import EarningsChart from '@/components/dashboard/EarningsChart';
import Skeleton from '@/components/ui/Skeleton';
import EmptyState from '@/components/ui/EmptyState';
import { Link } from "react-router-dom";
import { FiBriefcase, FiCheckCircle, FiDollarSign, FiTrendingUp, FiStar, FiCreditCard, FiActivity, FiUserCheck } from 'react-icons/fi';
import { useMemo } from 'react';
import { Sparkles } from 'lucide-react';

export default function DashboardPage() {
  const { publicKey, isConnected } = useWallet();
  const { jobs, loading } = useJobs(publicKey || undefined);
  const { events, loading: eventsLoading } = useContractEvents(GIG_CONTRACT_ID, 10_000);
  const { stats: repStats } = useReputation(publicKey);

  const stats = useMemo(() => {
    const myClientGigs = jobs.filter((j) => j.client === publicKey);
    const myFreelancerGigs = jobs.filter((j) => j.freelancer === publicKey);
    const completedGigs = myFreelancerGigs.filter((j) => j.status === 'completed');
    const totalEarned = completedGigs.reduce(
      (sum, j) => sum + Number(j.totalAmount),
      0
    );
    const activeGigs = [...myClientGigs, ...myFreelancerGigs].filter(
      (j) => !['completed', 'cancelled'].includes(j.status)
    );

    const totalSpent = myClientGigs
      .filter((j) => j.status === 'completed')
      .reduce((sum, j) => sum + Number(j.totalAmount), 0);

    return {
      totalEarned,
      totalSpent,
      activeCount: activeGigs.length,
      completedCount: completedGigs.length,
      totalGigs: myClientGigs.length + myFreelancerGigs.length,
      clientGigs: myClientGigs,
      freelancerGigs: myFreelancerGigs,
    };
  }, [jobs, publicKey]);

  if (!isConnected) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-500/10 border border-brand-500/30 text-brand-400 mb-6">
          <FiUserCheck className="h-8 w-8" />
        </div>
        <h1 className="text-3xl font-black text-white">Connect Wallet First</h1>
        <p className="mt-3 text-base text-surface-300">
          Connect your Stellar wallet to view active contract vaults, balance earnings, and activity metrics.
        </p>
      </div>
    );
  }

  const statCards = [
    {
      icon: FiDollarSign,
      label: 'Gig Earnings',
      value: `${stats.totalEarned.toFixed(2)} XLM`,
      color: 'text-brand-300',
      bg: 'bg-brand-500/15 border-brand-500/30',
    },
    {
      icon: FiCreditCard,
      label: 'Total Spent',
      value: `${stats.totalSpent.toFixed(2)} XLM`,
      color: 'text-neon-copper',
      bg: 'bg-neon-copper/15 border-neon-copper/30',
    },
    {
      icon: FiBriefcase,
      label: 'Active Vaults',
      value: String(stats.activeCount),
      color: 'text-brand-400',
      bg: 'bg-surface-800/80 border-surface-700/60',
    },
    {
      icon: FiCheckCircle,
      label: 'Completed Gigs',
      value: String(stats.completedCount),
      color: 'text-neon-emerald',
      bg: 'bg-neon-emerald/15 border-neon-emerald/30',
    },
    {
      icon: FiStar,
      label: 'Soroban Rep',
      value: repStats ? `${repStats.avgRating.toFixed(1)} / 5.0` : '5.0 ★',
      color: 'text-neon-amber',
      bg: 'bg-neon-amber/15 border-neon-amber/30',
    },
    {
      icon: FiTrendingUp,
      label: 'Total Contracts',
      value: String(stats.totalGigs),
      color: 'text-surface-300',
      bg: 'bg-surface-800/80 border-surface-700/60',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 animate-fade-in">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between border-b border-surface-700/50 pb-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-brand-400 mb-2">
            <Sparkles className="h-4 w-4 text-neon-emerald animate-pulse" />
            Soroban Account Workspace
          </div>
          <h1 className="text-3xl font-black text-white sm:text-5xl tracking-tight">Contract Dashboard</h1>
          <p className="mt-2 text-sm font-mono text-brand-300 bg-brand-500/10 px-3 py-1 rounded-full border border-brand-500/30 inline-block">
            {stellar.formatAddress(publicKey, 8, 8)}
          </p>
        </div>
        <Link to="/create" className="btn-primary shadow-neon-gold">
          <FiBriefcase className="h-4 w-4" />
          Post a New Gig
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {statCards.map((stat) => (
          <div key={stat.label} className="card border-surface-700/60 bg-surface-900/80 hover:border-brand-500/40">
            <div className={`mb-3 inline-flex rounded-xl p-3 items-center justify-center border ${stat.bg}`}>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </div>
            <p className="text-2xl font-black text-white">{stat.value}</p>
            <p className="mt-1 text-xs font-semibold text-surface-400 uppercase tracking-wider">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Content grid */}
      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_380px]">
        {/* Gigs */}
        <div>
          <h2 className="mb-6 text-xl font-bold text-white flex items-center gap-2">
            <FiBriefcase className="text-brand-400" />
            Your Contract Vaults
          </h2>

          {loading ? (
            <div className="space-y-4">
              {[0, 1, 2].map((i) => (
                <Skeleton key={i} className="h-44 rounded-2xl" />
              ))}
            </div>
          ) : stats.totalGigs === 0 ? (
            <EmptyState
              title="No Gig Contracts Yet"
              description="Post a new milestone gig or browse open jobs to get started."
              action={
                <Link to="/jobs" className="btn-primary">
                  Browse Gigs
                </Link>
              }
            />
          ) : (
            <div className="space-y-6">
              {stats.clientGigs.length > 0 && (
                <div>
                  <h3 className="mb-4 text-xs font-extrabold uppercase tracking-widest text-brand-400">gigs posted as client</h3>
                  <div className="grid gap-6 sm:grid-cols-2">
                    {stats.clientGigs.map((job) => (
                      <JobCard key={job.id} job={job} />
                    ))}
                  </div>
                </div>
              )}
              {stats.freelancerGigs.length > 0 && (
                <div>
                  <h3 className="mb-4 text-xs font-extrabold uppercase tracking-widest text-neon-emerald">gigs claimed as freelancer</h3>
                  <div className="grid gap-6 sm:grid-cols-2">
                    {stats.freelancerGigs.map((job) => (
                      <JobCard key={job.id} job={job} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right column */}
        <div className="space-y-8">
          {/* Earnings chart */}
          {stats.freelancerGigs.length > 0 && (
            <div>
              <h2 className="mb-4 text-xl font-bold text-white flex items-center gap-2">
                <FiTrendingUp className="text-neon-emerald" />
                Earnings History
              </h2>
              <div className="card p-5 border-surface-700/60 bg-surface-900/90">
                <EarningsChart jobs={stats.freelancerGigs} mode="earned" />
              </div>
            </div>
          )}
          {stats.clientGigs.length > 0 && stats.freelancerGigs.length === 0 && (
            <div>
              <h2 className="mb-4 text-xl font-bold text-white flex items-center gap-2">
                <FiCreditCard className="text-brand-400" />
                Spending Telemetry
              </h2>
              <div className="card p-5 border-surface-700/60 bg-surface-900/90">
                <EarningsChart jobs={stats.clientGigs} mode="spent" />
              </div>
            </div>
          )}

          {/* Profile link */}
          {publicKey && (
            <div className="card flex items-center justify-between gap-4 border-brand-500/30 bg-gradient-to-r from-brand-600/10 via-surface-900 to-surface-900 p-5">
              <div>
                <p className="text-base font-bold text-white">Public Soroban Profile</p>
                <p className="mt-1 text-xs text-surface-400">
                  {repStats ? `${repStats.avgRating.toFixed(1)}/5.0 · ${repStats.totalReviews} reviews` : 'Verified On-Chain Ledger Rep'}
                </p>
              </div>
              <Link
                to={`/profile/${publicKey}`}
                className="shrink-0 rounded-xl border border-brand-500/40 bg-brand-500/10 px-4 py-2.5 text-xs font-extrabold text-brand-300 hover:bg-brand-500/20 transition-all"
              >
                View Profile →
              </Link>
            </div>
          )}

          {/* Activity feed */}
          <div>
            <h2 className="mb-4 text-xl font-bold text-white flex items-center gap-2">
              <FiActivity className="text-neon-emerald" />
              Contract Event Stream
            </h2>
            <ActivityFeed events={events} loading={eventsLoading} />
          </div>
        </div>
      </div>
    </div>
  );
}
