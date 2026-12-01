'use client';

import { useState } from 'react';
import { Button, Dialog, Input, Select } from '@/components/ui';
import { useAdminAccountingAccountOperations } from '@/features/admin/finance/accounting/hooks/useAdminAccountingAccountOperations';
import type { AdminAccountingAccountType } from '@/features/admin/finance/accounting/models/admin-accounting-account.enums';
import { getAccountingOperationErrorMessage } from '../accounting-operation-error';
import { AccountingOperationFeedback } from '../AccountingOperationFeedback';

export interface AccountingAccountParentOption {
  readonly publicId: string;
  readonly code: string;
  readonly name: string;
}

export interface AccountingAccountCreateDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly parentAccounts?: readonly AccountingAccountParentOption[];
}

const ACCOUNT_TYPE_OPTIONS = [
  { value: 'ASSET', label: 'Asset' },
  { value: 'LIABILITY', label: 'Liability' },
  { value: 'EQUITY', label: 'Equity' },
  { value: 'REVENUE', label: 'Revenue' },
  { value: 'EXPENSE', label: 'Expense' },
];

export function AccountingAccountCreateDialog({
  open,
  onOpenChange,
  parentAccounts = [],
}: AccountingAccountCreateDialogProps) {
  const operations = useAdminAccountingAccountOperations();

  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [type, setType] = useState<AdminAccountingAccountType>('ASSET');
  const [parentAccountPublicId, setParentAccountPublicId] = useState('');
  const [feedback, setFeedback] = useState<{
    state: 'success' | 'error';
    message: string;
  } | null>(null);

  const isPending = operations.create.isPending;

  function handleOpenChange(nextOpen: boolean) {
    if (isPending) return;

    if (!nextOpen) {
      setCode('');
      setName('');
      setType('ASSET');
      setParentAccountPublicId('');
      setFeedback(null);
    }

    onOpenChange(nextOpen);
  }

  async function handleSubmit() {
    setFeedback(null);

    try {
      await operations.create.mutateAsync({
        code: code.trim(),
        name: name.trim(),
        type,
        ...(parentAccountPublicId
          ? { parentAccountPublicId }
          : {}),
      });

      setFeedback({
        state: 'success',
        message: 'The accounting account was created successfully.',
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
        onOpenChange={handleOpenChange}
        title="Create accounting account"
        description="Add an account to the chart of accounts."
        size="md"
        closeOnBackdropClick={!isPending}
        closeOnEscape={!isPending}
      >
        <div className="space-y-4">
          <Input
            label="Account code"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            placeholder="e.g. 1000"
            required
            disabled={isPending}
          />

          <Input
            label="Account name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Cash and cash equivalents"
            required
            disabled={isPending}
          />

          <Select
            label="Account type"
            value={type}
            onChange={(event) =>
              setType(event.target.value as AdminAccountingAccountType)
            }
            options={ACCOUNT_TYPE_OPTIONS}
            disabled={isPending}
          />

          {parentAccounts.length > 0 && (
            <Select
              label="Parent account"
              value={parentAccountPublicId}
              onChange={(event) =>
                setParentAccountPublicId(event.target.value)
              }
              options={[
                { value: '', label: 'No parent account' },
                ...parentAccounts.map((account) => ({
                  value: account.publicId,
                  label: `${account.code} — ${account.name}`,
                })),
              ]}
              disabled={isPending}
            />
          )}

          {feedback?.state === 'error' && (
            <AccountingOperationFeedback
              state="error"
              message={feedback.message}
              operation="Create account"
              onDismiss={() => setFeedback(null)}
            />
          )}

          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => handleOpenChange(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleSubmit}
              loading={isPending}
              disabled={!code.trim() || !name.trim()}
            >
              Create account
            </Button>
          </div>
        </div>
      </Dialog>

      {feedback?.state === 'success' && (
        <AccountingOperationFeedback
          state="success"
          message={feedback.message}
          operation="Create account"
          onDismiss={() => {
            setFeedback(null);
            handleOpenChange(false);
          }}
        />
      )}
    </>
  );
}