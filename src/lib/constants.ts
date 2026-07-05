export const GIG_CONTRACT_ID =
  import.meta.env.VITE_GIG_CONTRACT_ID || '';

export const ESCROW_CONTRACT_ID =
  import.meta.env.VITE_ESCROW_CONTRACT_ID || '';

export const REPUTATION_CONTRACT_ID =
  import.meta.env.VITE_REPUTATION_CONTRACT_ID || '';

export const STELLAR_RPC_URL =
  import.meta.env.VITE_STELLAR_RPC_URL || 'https://soroban-testnet.stellar.org';

export const HORIZON_URL = 'https://horizon-testnet.stellar.org';

export const NETWORK_PASSPHRASE = 'Test SDF Network ; September 2015';

export const EXPLORER_BASE_URL = 'https://stellar.expert/explorer/testnet';

export const STATUS_COLORS: Record<string, { bg: string; text: string; dot: string }> = {
  open: { bg: 'bg-surface-800/40 border border-surface-700', text: 'text-surface-300', dot: 'bg-surface-400' },
  funded: { bg: 'bg-brand-500/10 border border-brand-500/20', text: 'text-brand-400', dot: 'bg-brand-400' },
  in_progress: { bg: 'bg-surface-900 border border-surface-700', text: 'text-brand-400', dot: 'bg-brand-500' },
  under_review: { bg: 'bg-surface-950 border border-surface-700', text: 'text-surface-300', dot: 'bg-surface-400' },
  completed: { bg: 'bg-emerald-500/10 border border-emerald-500/20', text: 'text-emerald-400', dot: 'bg-emerald-400' },
  disputed: { bg: 'bg-red-500/10 border border-red-500/20', text: 'text-red-400', dot: 'bg-red-500' },
  cancelled: { bg: 'bg-surface-950 border border-surface-800', text: 'text-surface-500', dot: 'bg-surface-700' },
};

export const STATUS_LABELS: Record<string, string> = {
  open: 'Open',
  funded: 'Escrow Funded',
  in_progress: 'In Progress',
  under_review: 'In Review',
  completed: 'Completed',
  disputed: 'Disputed',
  cancelled: 'Cancelled',
  pending: 'Pending',
  submitted: 'Submitted',
  approved: 'Approved',
};
