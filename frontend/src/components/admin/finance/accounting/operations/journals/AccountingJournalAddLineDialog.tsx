'use client';

import { useState } from 'react';
import { Button, Dialog, Input, Select, Textarea } from '@/components/ui';
import type { AdminAccountingJournal } from '@/features/admin/finance/accounting/models/admin-accounting-journal.model';
import type { AdminAccountingJournalLineType } from '@/features/admin/finance/accounting/models/admin-accounting-journal.enums';
import { useAdminAccountingJournalOperations } from '@/features/admin/finance/accounting/hooks/useAdminAccountingJournalOperations';
import { getAccountingOperationErrorMessage } from '../accounting-operation-error';
import { AccountingOperationFeedback } from '../AccountingOperationFeedback';

export interface AccountingJournalAccountOption {
  readonly publicId: string;
  readonly code: string;
  readonly name: string;
}

interface Props {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly journal: AdminAccountingJournal;
  readonly entryId: string;
  readonly accounts: readonly AccountingJournalAccountOption[];
}

export function AccountingJournalAddLineDialog({
  open,
  onOpenChange,
  journal,
  entryId,
  accounts,
}: Props) {
  const operations = useAdminAccountingJournalOperations();

  const [accountPublicId, setAccountPublicId] = useState('');
  const [type, setType] = useState<AdminAccountingJournalLineType>('DEBIT');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [feedback, setFeedback] = useState<{
    state: 'success' | 'error';
    message: string;
  } | null>(null);

  const isPending = operations.addLine.isPending;

  async function handleSubmit() {
    const parsedAmount = Number(amount);

    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setFeedback({
        state: 'error',
        message: 'Enter a valid amount greater than zero.',
      });
      return;
    }

    setFeedback(null);

    try {
      await operations.addLine.mutateAsync({
        journalPublicId: journal.publicId,
        entryId,
        input: {
          accountPublicId,
          type,
          amount: parsedAmount,
          ...(description.trim()
            ? { description: description.trim() }
            : {}),
        },
      });

      setFeedback({
        state: 'success',
        message: 'The journal line was added successfully.',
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
    setAccountPublicId('');
    setType('DEBIT');
    setAmount('');
    setDescription('');
    onOpenChange(false);
  }

  return (
    <>
      <Dialog
        open={open && feedback?.state !== 'success'}
        onOpenChange={onOpenChange}
        title="Add journal line"
        description={`Add a line to entry ${entryId}.`}
        size="md"
        closeOnBackdropClick={!isPending}
        closeOnEscape={!isPending}
      >
        <div className="space-y-4">
          <Select
            label="Account"
            value={accountPublicId}
            onChange={(event) => setAccountPublicId(event.target.value)}
            disabled={isPending || !journal.isMutable}
            options={[
              { value: '', label: 'Select an account' },
              ...accounts.map((account) => ({
                value: account.publicId,
                label: `${account.code} — ${account.name}`,
              })),
            ]}
          />

          <Select
            label="Line type"
            value={type}
            onChange={(event) =>
              setType(event.target.value as AdminAccountingJournalLineType)
            }
            disabled={isPending || !journal.isMutable}
            options={[
              { value: 'DEBIT', label: 'Debit' },
              { value: 'CREDIT', label: 'Credit' },
            ]}
          />

          <Input
            label="Amount"
            type="number"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="Enter amount"
            disabled={isPending || !journal.isMutable}
            required
          />

          <Textarea
            label="Description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Optional line description"
            rows={2}
            disabled={isPending || !journal.isMutable}
          />

          <p className="text-xs text-[var(--foreground-secondary)]">
            The amount is submitted unchanged to the accounting API. No
            frontend currency-unit conversion is applied.
          </p>

          {!journal.isMutable && (
            <p className="text-sm text-[var(--warning)]">
              This journal is not currently mutable.
            </p>
          )}

          {feedback?.state === 'error' && (
            <AccountingOperationFeedback
              state="error"
              message={feedback.message}
              operation="Add journal line"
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
                !journal.isMutable ||
                !accountPublicId ||
                !amount ||
                !Number.isFinite(Number(amount)) ||
                Number(amount) <= 0
              }
            >
              Add line
            </Button>
          </div>
        </div>
      </Dialog>

      {feedback?.state === 'success' && (
        <AccountingOperationFeedback
          state="success"
          message={feedback.message}
          operation="Add journal line"
          onDismiss={handleDismiss}
        />
      )}
    </>
  );
}