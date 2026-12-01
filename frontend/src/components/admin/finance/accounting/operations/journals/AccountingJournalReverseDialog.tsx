'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui';
import type { AdminAccountingJournal } from '@/features/admin/finance/accounting/models/admin-accounting-journal.model';
import { useAdminAccountingJournalOperations } from '@/features/admin/finance/accounting/hooks/useAdminAccountingJournalOperations';
import { getAccountingOperationErrorMessage } from '../accounting-operation-error';
import { AccountingOperationConfirmation } from '../AccountingOperationConfirmation';
import { AccountingOperationFeedback } from '../AccountingOperationFeedback';

interface Props {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly journal: AdminAccountingJournal;
}

export function AccountingJournalReverseDialog({
  open,
  onOpenChange,
  journal,
}: Props) {
  const operations = useAdminAccountingJournalOperations();

  const [reason, setReason] = useState('');
  const [feedback, setFeedback] = useState<{
    state: 'success' | 'error';
    message: string;
  } | null>(null);

  async function handleConfirm() {
    setFeedback(null);

    try {
      await operations.reverse.mutateAsync({
        journalPublicId: journal.publicId,
        input: { reason: reason.trim() },
      });

      setFeedback({
        state: 'success',
        message: 'The journal reversal request completed successfully.',
      });
    } catch (error) {
      setFeedback({
        state: 'error',
        message: getAccountingOperationErrorMessage(error),
      });
    }
  }

  function handleDismiss() {
    setFeedback(null);
    setReason('');
    onOpenChange(false);
  }

  return (
    <>
      <AccountingOperationConfirmation
        open={open && feedback?.state !== 'success'}
        title="Reverse journal"
        description="Provide a reason for reversing this journal."
        confirmLabel="Reverse journal"
        destructive
        isPending={operations.reverse.isPending}
        onConfirm={handleConfirm}
        onOpenChange={onOpenChange}
      >
        <div className="space-y-3">
          <div className="rounded-[var(--radius-md)] border border-[var(--border)] p-3">
            <p className="text-sm font-medium text-[var(--foreground)]">
              Journal {journal.publicId}
            </p>
            <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
              Status: {journal.status}
            </p>
          </div>

          <Textarea
            label="Reason for reversal"
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            placeholder="Explain why this journal needs to be reversed"
            rows={3}
            required
            disabled={operations.reverse.isPending}
          />

          {!journal.canBeReversed && (
            <p className="text-sm text-[var(--warning)]">
              This journal is not currently marked as eligible for reversal.
            </p>
          )}

          {feedback?.state === 'error' && (
            <AccountingOperationFeedback
              state="error"
              message={feedback.message}
              operation="Reverse journal"
              onDismiss={() => setFeedback(null)}
            />
          )}
        </div>
      </AccountingOperationConfirmation>

      {feedback?.state === 'success' && (
        <AccountingOperationFeedback
          state="success"
          message={feedback.message}
          operation="Reverse journal"
          onDismiss={handleDismiss}
        />
      )}
    </>
  );
}