'use client';

import { useState } from 'react';

import { useAdminAccountingJournal } from '@/features/admin/finance/accounting/hooks';

import { AccountingErrorState, AccountingLoadingState } from '../../shared';

import { AccountingJournalDetailsLayout } from './AccountingJournalDetailsLayout';

import { AccountingJournalPostDialog } from '../../operations/journals/AccountingJournalPostDialog';
import { AccountingJournalReverseDialog } from '../../operations/journals/AccountingJournalReverseDialog';

export interface AccountingJournalDetailsContainerProps {
  readonly journalPublicId: string;
}

export function AccountingJournalDetailsContainer({
  journalPublicId,
}: AccountingJournalDetailsContainerProps) {
  const [isPostDialogOpen, setIsPostDialogOpen] = useState(false);
  const [isReverseDialogOpen, setIsReverseDialogOpen] = useState(false);

  const journalQuery = useAdminAccountingJournal(journalPublicId);

  if (journalQuery.isPending) {
    return (
      <AccountingLoadingState
        rows={6}
        label="Loading accounting journal..."
      />
    );
  }

  if (journalQuery.isError) {
    return (
      <AccountingErrorState
        title="Unable to load accounting journal"
        description="The journal could not be retrieved. Please try again."
        retryAction={{
          label: 'Try again',
          onClick: () => void journalQuery.refetch(),
        }}
      />
    );
  }

  const journal = journalQuery.data;

  if (!journal) {
    return (
      <AccountingErrorState
        title="Accounting journal not found"
        description="The requested journal does not exist or is no longer available."
      />
    );
  }

  const handleLifecycleAction = (action: 'post' | 'reverse') => {
    if (action === 'post') {
      setIsPostDialogOpen(true);
      return;
    }

    setIsReverseDialogOpen(true);
  };

  return (
    <>
      <AccountingJournalDetailsLayout
        journal={journal}
        onLifecycleAction={handleLifecycleAction}
      />

      <AccountingJournalPostDialog
        open={isPostDialogOpen}
        onOpenChange={setIsPostDialogOpen}
        journal={journal}
      />

      <AccountingJournalReverseDialog
        open={isReverseDialogOpen}
        onOpenChange={setIsReverseDialogOpen}
        journal={journal}
      />
    </>
  );
}