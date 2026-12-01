'use client';

import { useState } from 'react';

import { Button, Dialog } from '@/components/ui';

import type {
  AdminAccountingPeriod,
} from '@/features/admin/finance/accounting/models/admin-accounting-period.model';

import {
  useAdminAccountingPeriodOperations,
} from '@/features/admin/finance/accounting/hooks/useAdminAccountingPeriodOperations';

import { getAccountingOperationErrorMessage } from '../accounting-operation-error';
import { AccountingOperationFeedback } from '../AccountingOperationFeedback';

interface Props {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly period: AdminAccountingPeriod;
}

export function AccountingPeriodCloseDialog({
  open,
  onOpenChange,
  period,
}: Props) {
  const operations = useAdminAccountingPeriodOperations();

  const [feedback, setFeedback] = useState<{
    state: 'success' | 'error';
    message: string;
  } | null>(null);

  const isPending = operations.close.isPending;

  async function handleSubmit() {
    setFeedback(null);

    try {
      await operations.close.mutateAsync({
        publicId: period.publicId,
      });

      setFeedback({
        state: 'success',
        message: 'The accounting period was closed successfully.',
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
      <Dialog
        open={open && feedback?.state !== 'success'}
        onOpenChange={onOpenChange}
        title="Close accounting period"
        description={`Period ${period.name} (${period.publicId})`}
        size="md"
        closeOnBackdropClick={!isPending}
        closeOnEscape={!isPending}
      >
        <div className="space-y-4">
          <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background-subtle)] p-4">
            <p className="text-sm font-medium">
              You are about to close this accounting period.
            </p>

            <p className="mt-2 text-sm text-[var(--foreground-secondary)]">
              Once closed, the period will no longer accept journal
              postings. Make sure all required accounting activity
              has been completed before proceeding.
            </p>
          </div>

          {!period.canBeClosed && (
            <p className="text-sm text-[var(--warning)]">
              This accounting period is not currently eligible for closure.
            </p>
          )}

          {feedback?.state === 'error' && (
            <AccountingOperationFeedback
              state="error"
              message={feedback.message}
              operation="Close accounting period"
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
              variant="danger"
              onClick={handleSubmit}
              loading={isPending}
              disabled={!period.canBeClosed}
            >
              Close period
            </Button>
          </div>
        </div>
      </Dialog>

      {feedback?.state === 'success' && (
        <AccountingOperationFeedback
          state="success"
          message={feedback.message}
          operation="Close accounting period"
          onDismiss={handleDismiss}
        />
      )}
    </>
  );
}