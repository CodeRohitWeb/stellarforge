import { useParams, Link } from 'react-router-dom';
import { useJobs } from '@/hooks/useJobs';
import { useWallet } from '@/hooks/useWallet';
import { useEscrow } from '@/hooks/useEscrow';
import Badge from '@/components/ui/Badge';
import EscrowStatus from '@/components/escrow/EscrowStatus';
import MilestoneTimeline from '@/components/jobs/MilestoneTimeline';
import { FiArrowLeft } from 'react-icons/fi';

export default function GigDetail() {
  const { id } = useParams<{ id: string }>();
  const { publicKey } = useWallet();
  const { jobs, loading } = useJobs(publicKey || undefined);
  const { escrow, loading: escrowLoading } = useEscrow(Number(id), publicKey || undefined);

  const job = jobs.find((j) => j.id.toString() === id);

  if (loading) {
    return <div className="p-8 text-center text-surface-400">Loading gig...</div>;
  }

  if (!job) {
    return <div className="p-8 text-center text-surface-400">Gig not found</div>;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in">
      <Link to="/jobs" className="mb-6 inline-flex items-center gap-2 text-sm text-surface-400 hover:text-surface-100 transition-colors">
        <FiArrowLeft /> Back to Gigs
      </Link>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <div className="flex items-start justify-between">
              <h1 className="text-2xl font-bold text-surface-100">{job.title}</h1>
              <Badge status={job.status} />
            </div>
            <p className="mt-4 text-surface-300">{job.description}</p>
          </div>
          
          <MilestoneTimeline milestones={job.milestones} />
        </div>
        
        <div className="space-y-6">
          <EscrowStatus escrow={escrow} loading={escrowLoading} />
        </div>
      </div>
    </div>
  );
}
