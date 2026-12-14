
'use client';

import { useState } from 'react';

import { Textarea } from '@/components/ui';

import { AdminPlatformOwnershipConfirmDialog } from '../shared';

export interface AdminPlatformOwnershipCancelDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (cancellationReason: string) => void | Promise<void>;
  isLoading?: boolean;
  requestPublicId: string;
}

export function AdminPlatformOwnershipCancelDialog({
  open,
  onOpenChange,
  onConfirm,
  isLoading = false,
  requestPublicId,
}: AdminPlatformOwnershipCancelDialogProps) {
  const [cancellationReason, setCancellationReason] = useState('');

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) setCancellationReason('');
    onOpenChange(nextOpen);
  }

  function handleConfirm() {
    const reason = cancellationReason.trim();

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
      title="Cancel ownership change request?"
      description="This will cancel the pending request. Cancellation is not the same as rejecting a request or completing an ownership transfer."
      confirmLabel="Cancel request"
      cancelLabel="Keep request"
    >
      <div className="space-y-3">
        <p className="break-all font-mono text-xs text-[var(--foreground-muted)]">
          Request: {requestPublicId}
        </p>

        <div>
          <label
            htmlFor="ownership-request-cancellation-reason"
            className="mb-1.5 block text-sm font-medium text-[var(--foreground)]"
          >
            Cancellation reason
          </label>

          <Textarea
            id="ownership-request-cancellation-reason"
            value={cancellationReason}
            onChange={(event) => setCancellationReason(event.target.value)}
            rows={4}
            disabled={isLoading}
            placeholder="Explain why this request is being cancelled."
          />

          {!cancellationReason.trim() && (
            <p className="mt-1 text-xs text-[var(--foreground-muted)]">
              Enter a reason before confirming cancellation.
            </p>
          )}
        </div>
      </div>
    </AdminPlatformOwnershipConfirmDialog>
  );
}
