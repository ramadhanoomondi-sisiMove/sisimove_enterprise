'use client';

import { useState } from 'react';
import { Button, Dialog, Select } from '@/components/ui';
import { useAdminAccountingJournalOperations } from '@/features/admin/finance/accounting/hooks/useAdminAccountingJournalOperations';
import { getAccountingOperationErrorMessage } from '../accounting-operation-error';
import { AccountingOperationFeedback } from '../AccountingOperationFeedback';

export interface AccountingJournalPeriodOption {
  readonly publicId: string;
  readonly name: string;
  readonly canAcceptJournals: boolean;
}

export interface AccountingJournalCreateDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly periods?: readonly AccountingJournalPeriodOption[];
}

export function AccountingJournalCreateDialog({
  open,
  onOpenChange,
  periods = [],
}: AccountingJournalCreateDialogProps) {
  const operations = useAdminAccountingJournalOperations();

  const [periodPublicId, setPeriodPublicId] = useState('');
  const [feedback, setFeedback] = useState<{
    state: 'success' | 'error';
    message: string;
  } | null>(null);

  const isPending = operations.create.isPending;

  async function handleSubmit() {
    setFeedback(null);

    try {
      await operations.create.mutateAsync({
        currency: 'KES',
        ...(periodPublicId ? { periodPublicId } : {}),
      });

      setFeedback({
        state: 'success',
        message: 'The journal was created successfully.',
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
    setPeriodPublicId('');
    onOpenChange(false);
  }

  return (
    <>
      <Dialog
        open={open && feedback?.state !== 'success'}
        onOpenChange={onOpenChange}
        title="Create journal"
        description="Create a new KES accounting journal."
        size="sm"
        closeOnBackdropClick={!isPending}
        closeOnEscape={!isPending}
      >
        <div className="space-y-4">
          <Select
            label="Accounting period"
            value={periodPublicId}
            onChange={(event) => setPeriodPublicId(event.target.value)}
            disabled={isPending}
            options={[
              { value: '', label: 'No period selected' },
              ...periods.map((period) => ({
                value: period.publicId,
                label: period.canAcceptJournals
                  ? period.name
                  : `${period.name} — unavailable`,
                disabled: !period.canAcceptJournals,
              })),
            ]}
          />

          <p className="text-sm text-[var(--foreground-secondary)]">
            Currency: KES
          </p>

          {feedback?.state === 'error' && (
            <AccountingOperationFeedback
              state="error"
              message={feedback.message}
              operation="Create journal"
              onDismiss={() => setFeedback(null)}
            />
          )}

          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleSubmit}
              loading={isPending}
            >
              Create journal
            </Button>
          </div>
        </div>
      </Dialog>

      {feedback?.state === 'success' && (
        <AccountingOperationFeedback
          state="success"
          message={feedback.message}
          operation="Create journal"
          onDismiss={handleDismiss}
        />
      )}
    </>
  );
}