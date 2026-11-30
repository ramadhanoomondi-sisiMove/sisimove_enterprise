'use client';

import { useState } from 'react';

import type { FailAdminDisbursementRequest } from '@/features/admin/finance/disbursements/models';

export interface DisbursementFailDialogProps {
  readonly open: boolean;
  readonly disbursementPublicId: string;
  readonly isSubmitting?: boolean;
  readonly errorMessage?: string;
  readonly onConfirm: (request: FailAdminDisbursementRequest) => void;
  readonly onClose: () => void;
}

export function DisbursementFailDialog({
  open,
  disbursementPublicId,
  isSubmitting = false,
  errorMessage,
  onConfirm,
  onClose,
}: DisbursementFailDialogProps) {
  const [reason, setReason] = useState('');

  if (!open) {
    return null;
  }

  const trimmedReason = reason.trim();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!trimmedReason || isSubmitting) {
      return;
    }

    onConfirm({
      disbursementPublicId,
      reason: trimmedReason,
    });
  };

  const handleClose = () => {
    if (isSubmitting) {
      return;
    }

    setReason('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <form
        onSubmit={handleSubmit}
        role="dialog"
        aria-modal="true"
        aria-labelledby="disbursement-fail-title"
        className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-xl"
      >
        <h2
          id="disbursement-fail-title"
          className="text-lg font-semibold text-foreground"
        >
          Mark disbursement as failed
        </h2>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Record the reason this disbursement failed. The reason is required.
        </p>

        <div className="mt-5">
          <label
            htmlFor="disbursement-failure-reason"
            className="mb-2 block text-sm font-medium text-foreground"
          >
            Failure reason
          </label>

          <textarea
            id="disbursement-failure-reason"
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            rows={4}
            required
            disabled={isSubmitting}
            placeholder="Enter the reason for failure"
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
          />
        </div>

        {errorMessage ? (
          <p
            role="alert"
            className="mt-4 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive"
          >
            {errorMessage}
          </p>
        ) : null}

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleClose}
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-muted disabled:opacity-50"
          >
            Keep disbursement
          </button>

          <button
            type="submit"
            disabled={!trimmedReason || isSubmitting}
            className="rounded-lg bg-destructive px-4 py-2 text-sm font-semibold text-white hover:bg-destructive/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? 'Submitting…' : 'Mark as failed'}
          </button>
        </div>
      </form>
    </div>
  );
}