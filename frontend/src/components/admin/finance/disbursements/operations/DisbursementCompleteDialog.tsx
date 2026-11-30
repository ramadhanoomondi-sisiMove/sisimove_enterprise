'use client';

import type { CompleteAdminDisbursementRequest } from '@/features/admin/finance/disbursements/models';

import { DisbursementOperationConfirmation } from './DisbursementOperationConfirmation';

export interface DisbursementCompleteDialogProps {
  readonly open: boolean;
  readonly disbursementPublicId: string;
  readonly isSubmitting?: boolean;
  readonly errorMessage?: string;
  readonly onConfirm: (request: CompleteAdminDisbursementRequest) => void;
  readonly onClose: () => void;
}

export function DisbursementCompleteDialog({
  open,
  disbursementPublicId,
  isSubmitting = false,
  errorMessage,
  onConfirm,
  onClose,
}: DisbursementCompleteDialogProps) {
  return (
    <DisbursementOperationConfirmation
      open={open}
      title="Complete disbursement"
      description="Confirm that the disbursement has been successfully delivered before recording it as completed."
      confirmLabel="Complete disbursement"
      isSubmitting={isSubmitting}
      errorMessage={errorMessage}
      onCancel={onClose}
      onConfirm={() => onConfirm({ disbursementPublicId })}
    />
  );
}