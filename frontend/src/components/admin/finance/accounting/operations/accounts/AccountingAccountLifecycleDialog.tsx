'use client';

import { useState } from 'react';
import { Button } from '@/components/ui';
import type { AdminAccountingAccount } from '@/features/admin/finance/accounting/models/admin-accounting-account.model';
import { useAdminAccountingAccountOperations } from '@/features/admin/finance/accounting/hooks/useAdminAccountingAccountOperations';
import { getAccountingOperationErrorMessage } from '../accounting-operation-error';
import { AccountingOperationConfirmation } from '../AccountingOperationConfirmation';
import { AccountingOperationFeedback } from '../AccountingOperationFeedback';

export type AccountingAccountLifecycleOperation =
  | 'activate'
  | 'inactivate'
  | 'close';

export interface AccountingAccountLifecycleDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly account: AdminAccountingAccount;
  readonly operation: AccountingAccountLifecycleOperation;
}

const OPERATION_COPY: Record<
  AccountingAccountLifecycleOperation,
  {
    title: string;
    description: string;
    confirmLabel: string;
    successMessage: string;
    destructive: boolean;
    capability: keyof Pick<
      AdminAccountingAccount,
      'canBeActivated' | 'canBeInactivated' | 'canBeClosed'
    >;
  }
> = {
  activate: {
    title: 'Activate accounting account',
    description: 'This will request activation of the selected account.',
    confirmLabel: 'Activate account',
    successMessage: 'The account activation request completed successfully.',
    destructive: false,
    capability: 'canBeActivated',
  },
  inactivate: {
    title: 'Inactivate accounting account',
    description: 'This will request inactivation of the selected account.',
    confirmLabel: 'Inactivate account',
    successMessage: 'The account inactivation request completed successfully.',
    destructive: true,
    capability: 'canBeInactivated',
  },
  close: {
    title: 'Close accounting account',
    description:
      'This will request closure of the selected account. Review the account carefully before proceeding.',
    confirmLabel: 'Close account',
    successMessage: 'The account closure request completed successfully.',
    destructive: true,
    capability: 'canBeClosed',
  },
};

export function AccountingAccountLifecycleDialog({
  open,
  onOpenChange,
  account,
  operation,
}: AccountingAccountLifecycleDialogProps) {
  const operations = useAdminAccountingAccountOperations();
  const [feedback, setFeedback] = useState<{
    state: 'success' | 'error';
    message: string;
  } | null>(null);

  const copy = OPERATION_COPY[operation];
  const isPending =
    operation === 'activate'
      ? operations.activate.isPending
      : operation === 'inactivate'
        ? operations.inactivate.isPending
        : operations.close.isPending;

  const isAvailable = account[copy.capability];

  async function handleConfirm() {
    setFeedback(null);

    try {
      if (operation === 'activate') {
        await operations.activate.mutateAsync(account.publicId);
      } else if (operation === 'inactivate') {
        await operations.inactivate.mutateAsync(account.publicId);
      } else {
        await operations.close.mutateAsync(account.publicId);
      }

      setFeedback({
        state: 'success',
        message: copy.successMessage,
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
        title={copy.title}
        description={copy.description}
        confirmLabel={copy.confirmLabel}
        isPending={isPending}
        destructive={copy.destructive}
        onConfirm={handleConfirm}
        onOpenChange={onOpenChange}
      >
        <div className="space-y-3">
          <div className="rounded-[var(--radius-md)] border border-[var(--border)] p-3">
            <p className="text-sm font-medium text-[var(--foreground)]">
              {account.code} — {account.name}
            </p>
            <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
              Current status: {account.status}
            </p>
          </div>

          {!isAvailable && (
            <p className="text-sm text-[var(--danger)]">
              This operation is not currently available for this account.
            </p>
          )}

          {feedback?.state === 'error' && (
            <AccountingOperationFeedback
              state="error"
              message={feedback.message}
              operation={operation}
              onDismiss={() => setFeedback(null)}
            />
          )}

          {!isAvailable && (
            <div className="flex justify-end">
              <Button
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={isPending}
              >
                Close
              </Button>
            </div>
          )}
        </div>
      </AccountingOperationConfirmation>

      {feedback?.state === 'success' && (
        <AccountingOperationFeedback
          state="success"
          message={feedback.message}
          operation={operation}
          onDismiss={handleDismiss}
        />
      )}
    </>
  );
}