import { Link } from "react-router-dom";
import Badge from '@/components/ui/Badge';
import { stellar } from '@/lib/stellar';
import type { Job } from '@/lib/types';
import { FiArrowRight, FiLayers, FiUser, FiZap } from 'react-icons/fi';

interface JobCardProps {
  job: Job;
}

export default function JobCard({ job }: JobCardProps) {
  const completedMilestones = job.milestones.filter((m) => m.status === 'approved').length;

  return (
    <Link to={`/jobs/${job.id}`}>
      <div className="card-interactive group relative overflow-hidden border-surface-700/60 bg-surface-900/80 hover:border-brand-500/50 hover:shadow-neon-violet transition-all duration-300" id={`job-card-${job.id}`}>
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold text-white line-clamp-1 group-hover:text-brand-300 transition-colors">
            {job.title}
          </h3>
          <Badge status={job.status} />
        </div>

        <p className="mt-3 text-sm text-surface-300 line-clamp-2 leading-relaxed">
          {job.description}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-semibold text-surface-400">
          <span className="flex items-center gap-1.5 rounded-lg bg-surface-800/80 px-2.5 py-1 border border-surface-700/50">
            <FiUser className="h-3.5 w-3.5 text-brand-400" />
            {stellar.formatAddress(job.client, 4, 4)}
          </span>
          <span className="flex items-center gap-1.5 rounded-lg bg-surface-800/80 px-2.5 py-1 border border-surface-700/50">
            <FiLayers className="h-3.5 w-3.5 text-neon-cyan" />
            {completedMilestones}/{job.milestones.length} Milestones
          </span>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-surface-700/40 pt-4">
          <div>
            <span className="text-xs font-semibold text-surface-400 uppercase tracking-wider block">Budget Vault</span>
            <p className="text-xl font-black text-white">
              {Number(job.totalAmount).toFixed(2)}{' '}
              <span className="text-xs font-bold text-brand-400">XLM</span>
            </p>
          </div>
          
          <span className="flex items-center gap-1.5 text-xs font-bold text-brand-300 opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
            View Contract <FiArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
