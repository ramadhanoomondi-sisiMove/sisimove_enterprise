
'use client';

import { AlertTriangle } from 'lucide-react';

import { AdminPlatformOwnershipConfirmDialog } from '../shared';

export interface AdminPlatformOwnershipApproveDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void | Promise<void>;
  isLoading?: boolean;
  requestPublicId: string;
}

export function AdminPlatformOwnershipApproveDialog({
  open,
  onOpenChange,
  onConfirm,
  isLoading = false,
  requestPublicId,
}: AdminPlatformOwnershipApproveDialogProps) {
  return (
    <AdminPlatformOwnershipConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      onConfirm={onConfirm}
      isLoading={isLoading}
      title="Approve ownership change request?"
      description="Approval authorizes the request to proceed to its separate protected completion step. It does not transfer platform ownership."
      confirmLabel="Approve request"
      cancelLabel="Go back"
    >
      <div className="rounded-[var(--radius-md)] border border-[var(--warning)]/20 bg-[var(--warning-soft)] p-3">
        <div className="flex items-start gap-2">
          <AlertTriangle
            aria-hidden="true"
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--warning)]"
          />
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[var(--foreground)]">
              Protected operation
            </p>
            <p className="mt-1 break-all font-mono text-xs text-[var(--foreground-secondary)]">
              Request: {requestPublicId}
            </p>
          </div>
        </div>
      </div>
    </AdminPlatformOwnershipConfirmDialog>
  );
}
