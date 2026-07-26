import { useState, useEffect, useRef } from 'react';
import { useNavigate } from "react-router-dom";
import { useWallet } from '@/hooks/useWallet';
import { jobClient } from '@/lib/contracts/job-client';
import { stellar } from '@/lib/stellar';
import Button from '@/components/ui/Button';
import toast from 'react-hot-toast';
import type { MilestoneInput, TransactionStatus } from '@/lib/types';
import { FiDollarSign, FiPlus, FiSend, FiTrash2, FiShield } from 'react-icons/fi';
import { trackEvent } from '@/lib/analytics';
import { Sparkles } from 'lucide-react';

export default function CreateGigPage() {
  const navigate = useNavigate();
  const { publicKey, isConnected } = useWallet();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [milestones, setMilestones] = useState<MilestoneInput[]>([
    { description: '', amount: '' },
  ]);
  const [txStatus, setTxStatus] = useState<TransactionStatus>('idle');
  const pollRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (pollRef.current) {
        clearInterval(pollRef.current);
      }
    };
  }, []);

  const totalAmount = milestones.reduce((sum, m) => sum + (Number(m.amount) || 0), 0);

  const addMilestone = () => {
    setMilestones([...milestones, { description: '', amount: '' }]);
  };

  const removeMilestone = (index: number) => {
    if (milestones.length <= 1) return;
    setMilestones(milestones.filter((_, i) => i !== index));
  };

  const updateMilestone = (index: number, field: keyof MilestoneInput, value: string) => {
    const updated = [...milestones];
    updated[index] = { ...updated[index], [field]: value };
    setMilestones(updated);
  };

  const validate = (): boolean => {
    if (!title.trim()) {
      toast.error('Title is required.');
      return false;
    }
    if (!description.trim()) {
      toast.error('Description is required.');
      return false;
    }
    for (let i = 0; i < milestones.length; i++) {
      if (!milestones[i].description.trim()) {
        toast.error(`Milestone ${i + 1} needs a description.`);
        return false;
      }
      const amt = Number(milestones[i].amount);
      if (!amt || amt <= 0) {
        toast.error(`Milestone ${i + 1} needs a valid amount.`);
        return false;
      }
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || !publicKey) return;

    try {
      setTxStatus('pending');
      const result = await jobClient.createJob({
        publicKey,
        title: title.trim(),
        description: description.trim(),
        milestones,
      });

      toast.success('Gig created successfully!');
      setTxStatus('success');
      trackEvent('gig_created', {
        title: title.trim(),
        milestones_count: milestones.length,
        total_amount: totalAmount,
        tx_hash: result.hash,
      });

      /* Wait for confirmation then redirect */
      const poll = setInterval(async () => {
        const status = await stellar.pollTransaction(result.hash);
        if (status.status === 'SUCCESS') {
          if (pollRef.current) clearInterval(pollRef.current);
          navigate('/jobs');
        } else if (status.status === 'FAILED') {
          if (pollRef.current) clearInterval(pollRef.current);
          setTxStatus('failed');
          toast.error('Transaction failed on-chain.');
        }
      }, 3000);
      pollRef.current = poll;
    } catch (err: unknown) {
      setTxStatus('failed');
      const message = err instanceof Error ? err.message : 'Failed to create gig';
      toast.error(message);
    }
  };

  if (!isConnected) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-500/10 border border-brand-500/30 text-brand-400 mb-6">
          <FiShield className="h-8 w-8" />
        </div>
        <h1 className="text-3xl font-black text-white">Connect Wallet First</h1>
        <p className="mt-3 text-base text-surface-300">
          Connect your Freighter Stellar wallet to instantiate a Soroban escrow gig vault.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 animate-fade-in">
      <div className="border-b border-surface-700/50 pb-8 mb-8">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-brand-400 mb-2">
          <Sparkles className="h-4 w-4 text-neon-emerald animate-pulse" />
          Soroban Escrow Instantiation
        </div>
        <h1 className="text-3xl font-black text-white sm:text-5xl tracking-tight">Post a New Gig</h1>
        <p className="mt-2 text-base text-surface-300">
          Define milestone deliverables with individual payment amounts. The total will be locked in Soroban escrow on-chain.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Title */}
        <label className="block">
          <span className="mb-2.5 block text-sm font-bold uppercase tracking-wider text-surface-300">Gig Title</span>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Build a responsive Soroban dApp landing page"
            className="field-input h-14 text-base"
            disabled={txStatus === 'pending'}
          />
        </label>

        {/* Description */}
        <label className="block">
          <span className="mb-2.5 block text-sm font-bold uppercase tracking-wider text-surface-300">Description</span>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe scope of work, technical requirements, and acceptance criteria..."
            rows={5}
            className="field-input h-auto py-4 text-base resize-none"
            disabled={txStatus === 'pending'}
          />
        </label>

        {/* Milestones */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-bold uppercase tracking-wider text-surface-300">
              Milestone Breakdown ({milestones.length})
            </span>
            <button
              type="button"
              onClick={addMilestone}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-500/10 px-4 py-2 text-xs font-extrabold text-brand-300 border border-brand-500/30 hover:bg-brand-500/20 transition-all"
            >
              <FiPlus className="h-4 w-4" />
              Add Milestone
            </button>
          </div>

          <div className="space-y-4">
            {milestones.map((m, index) => (
              <div
                key={index}
                className="rounded-2xl border border-surface-700/70 bg-surface-900/80 p-5 shadow-xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-black tracking-widest text-brand-400 bg-brand-500/10 px-3 py-1 rounded-full border border-brand-500/20">
                    MILESTONE 0{index + 1}
                  </span>
                  {milestones.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeMilestone(index)}
                      className="text-surface-500 hover:text-rose-400 p-1.5 rounded-lg hover:bg-rose-500/10 transition-all"
                    >
                      <FiTrash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
                <div className="grid gap-4 sm:grid-cols-[1fr_160px]">
                  <input
                    value={m.description}
                    onChange={(e) => updateMilestone(index, 'description', e.target.value)}
                    placeholder="Milestone description or deliverable target"
                    className="field-input"
                    disabled={txStatus === 'pending'}
                  />
                  <div className="relative">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={m.amount}
                      onChange={(e) => updateMilestone(index, 'amount', e.target.value)}
                      placeholder="0.00"
                      className="field-input pr-14 font-bold"
                      disabled={txStatus === 'pending'}
                    />
                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-extrabold text-brand-400">
                      XLM
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Total */}
        <div className="flex items-center justify-between rounded-2xl border border-brand-500/40 bg-gradient-to-r from-brand-600/15 via-surface-900 to-brand-600/15 p-5 shadow-lg shadow-brand-500/5">
          <span className="flex items-center gap-2.5 text-base font-bold text-brand-300">
            <FiDollarSign className="h-5 w-5 text-neon-emerald" />
            Total Locked Escrow Amount
          </span>
          <span className="text-2xl font-black text-white">
            {totalAmount.toFixed(2)} <span className="text-sm text-brand-400 font-bold">XLM</span>
          </span>
        </div>

        {/* Submit */}
        <Button
          type="submit"
          loading={txStatus === 'pending'}
          icon={<FiSend className="h-5 w-5" />}
          className="w-full h-14 text-base font-bold shadow-neon-gold"
        >
          {txStatus === 'pending' ? 'Instantiating Soroban Vault...' : 'Instantiate Gig & Lock Escrow'}
        </Button>
      </form>
    </div>
  );
}
