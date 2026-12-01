'use client';

import { useEffect, useState } from 'react';
import { Button, Dialog, Input } from '@/components/ui';
import { useAdminAccountingAccountOperations } from '@/features/admin/finance/accounting/hooks/useAdminAccountingAccountOperations';
import type { AdminAccountingAccount } from '@/features/admin/finance/accounting/models/admin-accounting-account.model';
import { getAccountingOperationErrorMessage } from '../accounting-operation-error';
import { AccountingOperationFeedback } from '../AccountingOperationFeedback';

export interface AccountingAccountUpdateDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly account: AdminAccountingAccount;
}

export function AccountingAccountUpdateDialog({
  open,
  onOpenChange,
  account,
}: AccountingAccountUpdateDialogProps) {
  const operations = useAdminAccountingAccountOperations();
  const [name, setName] = useState(account.name);
  const [feedback, setFeedback] = useState<{
    state: 'success' | 'error';
    message: string;
  } | null>(null);

  const isPending = operations.update.isPending;

  useEffect(() => {
    if (open) {
      setName(account.name);
      setFeedback(null);
    }
  }, [open, account.publicId, account.name]);

  async function handleSubmit() {
    setFeedback(null);

    try {
      await operations.update.mutateAsync({
        publicId: account.publicId,
        input: { name: name.trim() },
      });

      setFeedback({
        state: 'success',
        message: 'The accounting account was updated successfully.',
      });
    } catch (error) {
      setFeedback({
        state: 'error',
        message: getAccountingOperationErrorMessage(error),
      });
    }
  }

  return (
    <>
      <Dialog
        open={open && feedback?.state !== 'success'}
        onOpenChange={onOpenChange}
        title="Update accounting account"
        description={`${account.code} — ${account.name}`}
        size="sm"
        closeOnBackdropClick={!isPending}
        closeOnEscape={!isPending}
      >
        <div className="space-y-4">
          <Input
            label="Account name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            disabled={isPending || !account.canBeModified}
          />

          {!account.canBeModified && (
            <p className="text-sm text-[var(--foreground-secondary)]">
              This account is not currently available for modification.
            </p>
          )}

          {feedback?.state === 'error' && (
            <AccountingOperationFeedback
              state="error"
              message={feedback.message}
              operation="Update account"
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
              disabled={
                !account.canBeModified ||
                !name.trim() ||
                name.trim() === account.name
              }
            >
              Save changes
            </Button>
          </div>
        </div>
      </Dialog>

      {feedback?.state === 'success' && (
        <AccountingOperationFeedback
          state="success"
          message={feedback.message}
          operation="Update account"
          onDismiss={() => {
            setFeedback(null);
            onOpenChange(false);
          }}
        />
      )}
    </>
  );
}