
'use client';

import { useState } from 'react';

import { Textarea } from '@/components/ui';

import { AdminPlatformOwnershipConfirmDialog } from '../shared';

export interface AdminPlatformOwnershipRejectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (rejectionReason: string) => void | Promise<void>;
  isLoading?: boolean;
  requestPublicId: string;
}

export function AdminPlatformOwnershipRejectDialog({
  open,
  onOpenChange,
  onConfirm,
  isLoading = false,
  requestPublicId,
}: AdminPlatformOwnershipRejectDialogProps) {
  const [rejectionReason, setRejectionReason] = useState('');

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) setRejectionReason('');
    onOpenChange(nextOpen);
  }

  function handleConfirm() {
    const reason = rejectionReason.trim();

    if (!reason || isLoading) return;

    return onConfirm(reason);
  }

  return (
    <AdminPlatformOwnershipConfirmDialog
      open={open}
      onOpenChange={handleOpenChange}
      onConfirm={handleConfirm}
      isLoading={isLoading}
      isDestructive
      title="Reject ownership change request?"
      description="This records a rejection decision. A clear reason is required and will be retained with the request."
      confirmLabel="Reject request"
      cancelLabel="Go back"
    >
      <div className="space-y-3">
        <p className="break-all font-mono text-xs text-[var(--foreground-muted)]">
          Request: {requestPublicId}
        </p>

        <div>
          <label
            htmlFor="ownership-request-rejection-reason"
            className="mb-1.5 block text-sm font-medium text-[var(--foreground)]"
          >
            Rejection reason
          </label>

          <Textarea
            id="ownership-request-rejection-reason"
            value={rejectionReason}
            onChange={(event) => setRejectionReason(event.target.value)}
            rows={4}
            disabled={isLoading}
            placeholder="Explain why this request is being rejected."
          />

          {!rejectionReason.trim() && (
            <p className="mt-1 text-xs text-[var(--foreground-muted)]">
              Enter a reason before confirming rejection.
            </p>
          )}
        </div>
      </div>
    </AdminPlatformOwnershipConfirmDialog>
  );
}
