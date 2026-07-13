import type { EscrowDeposit } from '@/lib/types';
import { FiLock, FiUnlock } from 'react-icons/fi';
import Skeleton from '../ui/Skeleton';

interface EscrowStatusProps {
  escrow: EscrowDeposit | null;
  loading?: boolean;
}

export default function EscrowStatus({ escrow, loading }: EscrowStatusProps) {
  if (loading) {
    return (
      <div className="card space-y-3">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-2 w-full" />
        <div className="mt-4 grid grid-cols-3 gap-3">
          <Skeleton className="h-10" />
          <Skeleton className="h-10" />
          <Skeleton className="h-10" />
        </div>
      </div>
    );
  }

  if (!escrow) {
    return (
      <div className="card">
        <div className="flex items-center gap-2 text-sm font-semibold text-surface-100">
          <FiLock className="h-4 w-4 text-surface-400" />
          Escrow
        </div>
        <p className="mt-3 text-sm text-surface-500">
          No escrow deposit found for this gig. The client must fund the escrow before a freelancer can accept.
        </p>
      </div>
    );
  }

  const total = Number(escrow.totalAmount);
  const released = Number(escrow.releasedAmount);
  const remaining = total - released;
  const releasedPercent = total > 0 ? (released / total) * 100 : 0;

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-semibold text-surface-100">
          {escrow.isActive ? (
            <FiLock className="h-4 w-4 text-surface-400" />
          ) : (
            <FiUnlock className="h-4 w-4 text-brand-400" />
          )}
          Escrow {escrow.isActive ? 'Active' : 'Settled'}
        </div>
        <span
          className={`status-badge ${
            escrow.isActive
              ? 'bg-surface-800 text-surface-200 border border-surface-700/50'
              : 'bg-brand-500/10 text-brand-400 border border-brand-500/20'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              escrow.isActive ? 'bg-surface-400' : 'bg-brand-400'
            }`}
          />
          {escrow.isActive ? 'Locked' : 'Released'}
        </span>
      </div>

      {/* Progress bar */}
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-surface-800">
        <div
          className="h-full rounded-full bg-brand-400 transition-all duration-700"
          style={{ width: `${releasedPercent}%` }}
        />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 text-center">
        <div>
          <p className="text-xs text-surface-400">Total</p>
          <p className="mt-1 text-sm font-semibold text-surface-100">{total.toFixed(2)}</p>
          <p className="text-xs text-surface-500">XLM</p>
        </div>
        <div>
          <p className="text-xs text-surface-400">Released</p>
          <p className="mt-1 text-sm font-semibold text-brand-400">{released.toFixed(2)}</p>
          <p className="text-xs text-surface-500">XLM</p>
        </div>
        <div>
          <p className="text-xs text-surface-400">Remaining</p>
          <p className="mt-1 text-sm font-semibold text-surface-400">{remaining.toFixed(2)}</p>
          <p className="text-xs text-surface-500">XLM</p>
        </div>
      </div>
    </div>
  );
}
