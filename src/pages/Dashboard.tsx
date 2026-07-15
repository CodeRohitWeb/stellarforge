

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
import { FiBriefcase, FiCheckCircle, FiDollarSign, FiTrendingUp, FiStar, FiCreditCard } from 'react-icons/fi';
import { useMemo } from 'react';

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
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-surface-100">Connect Wallet</h1>
        <p className="mt-3 text-surface-400">Connect your wallet to view your dashboard.</p>
      </div>
    );
  }

  const statCards = [
    {
      icon: FiDollarSign,
      label: 'Gig Earnings',
      value: `${stats.totalEarned.toFixed(2)} XLM`,
      color: 'text-brand-400',
      bg: 'bg-brand-500/10 border border-brand-500/20',
    },
    {
      icon: FiCreditCard,
      label: 'Total Spent',
      value: `${stats.totalSpent.toFixed(2)} XLM`,
      color: 'text-surface-300',
      bg: 'bg-surface-800/80 border border-surface-700/50',
    },
    {
      icon: FiBriefcase,
      label: 'Active Gigs',
      value: String(stats.activeCount),
      color: 'text-brand-400',
      bg: 'bg-surface-800/80 border border-surface-700/50',
    },
    {
      icon: FiCheckCircle,
      label: 'Completed',
      value: String(stats.completedCount),
      color: 'text-emerald-400',
      bg: 'bg-surface-800/80 border border-surface-700/50',
    },
    {
      icon: FiStar,
      label: 'Reputation',
      value: repStats ? `${repStats.avgRating.toFixed(1)} / 5.0` : '—',
      color: 'text-amber-400',
      bg: 'bg-surface-800/80 border border-surface-700/50',
    },
    {
      icon: FiTrendingUp,
      label: 'Total Gigs',
      value: String(stats.totalGigs),
      color: 'text-surface-400',
      bg: 'bg-surface-800/80 border border-surface-700/50',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-surface-100 sm:text-3xl">Dashboard</h1>
          <p className="mt-1 text-sm text-brand-400">
            {stellar.formatAddress(publicKey, 6, 6)}
          </p>
        </div>
        <Link to="/create" className="btn-primary">
          <FiBriefcase className="h-4 w-4" />
          Post a Gig
        </Link>
      </div>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {statCards.map((stat) => (
          <div key={stat.label} className="card">
            <div className={`mb-3 inline-flex rounded-xl p-2.5 items-center justify-center ${stat.bg}`}>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </div>
            <p className="text-2xl font-bold text-surface-100">{stat.value}</p>
            <p className="mt-1 text-xs text-surface-400">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Content grid */}
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        {/* Gigs */}
        <div>
          <h2 className="mb-4 text-lg font-semibold text-surface-100">My Gigs</h2>

          {loading ? (
            <div className="space-y-4">
              {[0, 1, 2].map((i) => (
                <Skeleton key={i} className="h-40" />
              ))}
            </div>
          ) : stats.totalGigs === 0 ? (
            <EmptyState
              title="No gigs yet"
              description="Post your first gig or find work to get started."
              action={
                <Link to="/jobs" className="btn-primary">
                  Browse Gigs
                </Link>
              }
            />
          ) : (
            <div className="space-y-4">
              {stats.clientGigs.length > 0 && (
                <div>
                  <h3 className="mb-3 text-sm font-medium text-surface-400">As Client</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {stats.clientGigs.map((job) => (
                      <JobCard key={job.id} job={job} />
                    ))}
                  </div>
                </div>
              )}
              {stats.freelancerGigs.length > 0 && (
                <div>
                  <h3 className="mb-3 text-sm font-medium text-surface-400">As Freelancer</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {stats.freelancerGigs.map((job) => (
                      <JobCard key={job.id} job={job} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right column: charts, profile, activity */}
        <div className="space-y-8">
          {/* Earnings chart */}
          {stats.freelancerGigs.length > 0 && (
            <div>
              <h2 className="mb-4 text-lg font-semibold text-surface-100">Earnings</h2>
              <div className="card p-4">
                <EarningsChart jobs={stats.freelancerGigs} mode="earned" />
              </div>
            </div>
          )}
          {stats.clientGigs.length > 0 && stats.freelancerGigs.length === 0 && (
            <div>
              <h2 className="mb-4 text-lg font-semibold text-surface-100">Spending</h2>
              <div className="card p-4">
                <EarningsChart jobs={stats.clientGigs} mode="spent" />
              </div>
            </div>
          )}

          {/* Profile link */}
          {publicKey && (
            <div className="card flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-surface-100">Your Profile</p>
                <p className="mt-0.5 text-xs text-surface-500">
                  {repStats ? `${repStats.avgRating.toFixed(1)}/5.0 · ${repStats.totalReviews} reviews` : 'No reviews yet'}
                </p>
              </div>
              <Link
                to={`/profile/${publicKey}`}
                className="shrink-0 rounded-lg border border-surface-700 px-3 py-2 text-xs font-medium text-surface-400 hover:text-surface-100 hover:border-surface-600 transition-all"
              >
                View Profile →
              </Link>
            </div>
          )}

          {/* Activity feed */}
          <div>
            <h2 className="mb-4 text-lg font-semibold text-surface-100">Activity</h2>
            <ActivityFeed events={events} loading={eventsLoading} />
          </div>
        </div>
      </div>
    </div>
  );
}
