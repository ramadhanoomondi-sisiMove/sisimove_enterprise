'use client';

import type { CancelAdminDisbursementRequest } from '@/features/admin/finance/disbursements/models';

import { DisbursementOperationConfirmation } from './DisbursementOperationConfirmation';

export interface DisbursementCancelDialogProps {
  readonly open: boolean;
  readonly disbursementPublicId: string;
  readonly isSubmitting?: boolean;
  readonly errorMessage?: string;
  readonly onConfirm: (request: CancelAdminDisbursementRequest) => void;
  readonly onClose: () => void;
}

export function DisbursementCancelDialog({
  open,
  disbursementPublicId,
  isSubmitting = false,
  errorMessage,
  onConfirm,
  onClose,
}: DisbursementCancelDialogProps) {
  return (
    <DisbursementOperationConfirmation
      open={open}
      title="Cancel disbursement"
      description="You are about to submit a cancellation request for this disbursement. Confirm that you intend to proceed."
      confirmLabel="Cancel disbursement"
      destructive
      isSubmitting={isSubmitting}
      errorMessage={errorMessage}
      onCancel={onClose}
      onConfirm={() => onConfirm({ disbursementPublicId })}
    />
  );
}