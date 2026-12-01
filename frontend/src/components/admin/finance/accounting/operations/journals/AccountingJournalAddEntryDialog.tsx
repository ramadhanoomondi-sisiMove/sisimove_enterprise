'use client';

import { useState } from 'react';
import { Button, Dialog, Input, Textarea } from '@/components/ui';
import type { AdminAccountingJournal } from '@/features/admin/finance/accounting/models/admin-accounting-journal.model';
import { useAdminAccountingJournalOperations } from '@/features/admin/finance/accounting/hooks/useAdminAccountingJournalOperations';
import { getAccountingOperationErrorMessage } from '../accounting-operation-error';
import { AccountingOperationFeedback } from '../AccountingOperationFeedback';

interface Props {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly journal: AdminAccountingJournal;
}

export function AccountingJournalAddEntryDialog({
  open,
  onOpenChange,
  journal,
}: Props) {
  const operations = useAdminAccountingJournalOperations();

  const [entryDate, setEntryDate] = useState('');
  const [description, setDescription] = useState('');
  const [feedback, setFeedback] = useState<{
    state: 'success' | 'error';
    message: string;
  } | null>(null);

  const isPending = operations.addEntry.isPending;

  async function handleSubmit() {
    setFeedback(null);

    try {
      await operations.addEntry.mutateAsync({
        journalPublicId: journal.publicId,
        input: {
          entryDate,
          ...(description.trim()
            ? { description: description.trim() }
            : {}),
        },
      });

      setFeedback({
        state: 'success',
        message: 'The journal entry was added successfully.',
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
    setEntryDate('');
    setDescription('');
    onOpenChange(false);
  }

  return (
    <>
      <Dialog
        open={open && feedback?.state !== 'success'}
        onOpenChange={onOpenChange}
        title="Add journal entry"
        description={`Journal ${journal.publicId}`}
        size="md"
        closeOnBackdropClick={!isPending}
        closeOnEscape={!isPending}
      >
        <div className="space-y-4">
              <Input
            label="Entry date"
            type="date"
            value={entryDate}
            onChange={(event) => setEntryDate(event.target.value)}
            disabled={isPending || !journal.isMutable}
            required
          />

          <Textarea
            label="Description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Describe the journal entry"
            rows={3}
            disabled={isPending || !journal.isMutable}
          />

          {!journal.isMutable && (
            <p className="text-sm text-[var(--warning)]">
              This journal is not currently mutable.
            </p>
          )}

          {feedback?.state === 'error' && (
            <AccountingOperationFeedback
              state="error"
              message={feedback.message}
              operation="Add journal entry"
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
              disabled={!journal.isMutable || !entryDate}
            >
              Add entry
            </Button>
          </div>
        </div>
      </Dialog>

      {feedback?.state === 'success' && (
        <AccountingOperationFeedback
          state="success"
          message={feedback.message}
          operation="Add journal entry"
          onDismiss={handleDismiss}
        />
      )}
    </>
  );
}