'use client';

import type { ProcessAdminDisbursementRequest } from '@/features/admin/finance/disbursements/models';

import { DisbursementOperationConfirmation } from './DisbursementOperationConfirmation';

export interface DisbursementProcessDialogProps {
  readonly open: boolean;
  readonly disbursementPublicId: string;
  readonly isSubmitting?: boolean;
  readonly errorMessage?: string;
  readonly onConfirm: (request: ProcessAdminDisbursementRequest) => void;
  readonly onClose: () => void;
}

export function DisbursementProcessDialog({
  open,
  disbursementPublicId,
  isSubmitting = false,
  errorMessage,
  onConfirm,
  onClose,
}: DisbursementProcessDialogProps) {
  return (
    <DisbursementOperationConfirmation
      open={open}
      title="Process disbursement"
      description="You are about to request processing for this disbursement. Confirm that you intend to submit this operation."
      confirmLabel="Process disbursement"
      isSubmitting={isSubmitting}
      errorMessage={errorMessage}
      onCancel={onClose}
      onConfirm={() => onConfirm({ disbursementPublicId })}
    />
  );
}