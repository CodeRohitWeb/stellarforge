import { useMemo, useState } from 'react';
import { useWallet } from '@/hooks/useWallet';
import { useJobs } from '@/hooks/useJobs';
import JobCard from '@/components/jobs/JobCard';
import Skeleton from '@/components/ui/Skeleton';
import EmptyState from '@/components/ui/EmptyState';
import { Link } from "react-router-dom";
import { FiBriefcase, FiSearch, FiSliders } from 'react-icons/fi';
import { Sparkles } from 'lucide-react';

const statusFilters = ['all', 'open', 'funded', 'in_progress', 'completed', 'disputed'];

export default function GigsPage() {
  const { publicKey } = useWallet();
  const { jobs, loading } = useJobs(publicKey || undefined);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = useMemo(() => {
    let result = jobs;
    if (statusFilter !== 'all') {
      result = result.filter((j) => j.status === statusFilter);
    }
    const needle = search.trim().toLowerCase();
    if (needle) {
      result = result.filter(
        (j) =>
          j.title.toLowerCase().includes(needle) ||
          j.description.toLowerCase().includes(needle)
      );
    }
    return result;
  }, [jobs, search, statusFilter]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 animate-fade-in">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between border-b border-surface-700/50 pb-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-brand-400 mb-2">
            <Sparkles className="h-4 w-4 text-neon-emerald animate-pulse" />
            Decentralized Soroban Ledger
          </div>
          <h1 className="text-3xl font-black text-white sm:text-5xl tracking-tight">Browse Open Gigs</h1>
          <p className="mt-2 text-base text-surface-300">
            {jobs.length} active freelance gig contract{jobs.length === 1 ? '' : 's'} available on Soroban
          </p>
        </div>
        <Link to="/create" className="btn-primary shadow-neon-gold">
          <FiBriefcase className="h-4 w-4" />
          Post a New Gig
        </Link>
      </div>

      {/* Filters */}
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <FiSearch className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-surface-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by keywords, skills, or escrow title..."
            className="field-input pl-12 h-14 bg-surface-900/90 text-base"
          />
        </label>
        <div className="flex flex-wrap gap-2 items-center bg-surface-900/60 p-2 rounded-2xl border border-surface-700/50">
          <span className="hidden sm:flex items-center gap-1 text-xs font-bold text-surface-400 px-2 uppercase tracking-wider">
            <FiSliders className="h-3.5 w-3.5" /> Filter:
          </span>
          {statusFilters.map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`rounded-xl px-4 py-2 text-xs font-bold capitalize transition-all duration-200 ${
                statusFilter === s
                  ? 'bg-gradient-to-r from-amber-600 via-brand-500 to-amber-500 text-surface-950 shadow-md shadow-brand-500/20 border border-brand-400/40'
                  : 'bg-surface-800/60 text-surface-400 hover:text-white hover:bg-surface-800 border border-surface-700/50'
              }`}
            >
              {s === 'all' ? 'All Gigs' : s.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="mt-10">
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-56 rounded-2xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState
            title="No Gigs Found"
            description={
              search || statusFilter !== 'all'
                ? 'Try adjusting your search query or status filter buttons.'
                : 'Be the first to create and lock an escrow gig on StellarForge!'
            }
            action={
              <Link to="/create" className="btn-primary">
                Post a Gig
              </Link>
            }
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
