'use client';

import { useState } from 'react';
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

export function AccountingJournalPostDialog({
  open,
  onOpenChange,
  journal,
}: Props) {
  const operations = useAdminAccountingJournalOperations();
  const [feedback, setFeedback] = useState<{
    state: 'success' | 'error';
    message: string;
  } | null>(null);

  async function handleConfirm() {
    setFeedback(null);

    try {
      await operations.post.mutateAsync(journal.publicId);

      setFeedback({
        state: 'success',
        message: 'The journal posting request completed successfully.',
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
    onOpenChange(false);
  }

  return (
    <>
      <AccountingOperationConfirmation
        open={open && feedback?.state !== 'success'}
        title="Post journal"
        description="Confirm that you want to submit this journal for posting."
        confirmLabel="Post journal"
        isPending={operations.post.isPending}
        onConfirm={handleConfirm}
        onOpenChange={onOpenChange}
      >
        <div className="rounded-[var(--radius-md)] border border-[var(--border)] p-3">
          <p className="text-sm font-medium text-[var(--foreground)]">
            Journal {journal.publicId}
          </p>
          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            Debit total: {journal.totalDebit}
          </p>
          <p className="text-sm text-[var(--foreground-secondary)]">
            Credit total: {journal.totalCredit}
          </p>
          <p className="text-sm text-[var(--foreground-secondary)]">
            Balance difference: {journal.balanceDifference}
          </p>
        </div>

        {!journal.canBePosted && (
          <p className="mt-3 text-sm text-[var(--warning)]">
            The journal is not currently marked as eligible for posting.
          </p>
        )}

        {feedback?.state === 'error' && (
          <AccountingOperationFeedback
            state="error"
            message={feedback.message}
            operation="Post journal"
            onDismiss={() => setFeedback(null)}
          />
        )}
      </AccountingOperationConfirmation>

      {feedback?.state === 'success' && (
        <AccountingOperationFeedback
          state="success"
          message={feedback.message}
          operation="Post journal"
          onDismiss={handleDismiss}
        />
      )}
    </>
  );
}