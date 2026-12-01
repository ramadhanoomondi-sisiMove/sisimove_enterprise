'use client';

import { AccountingErrorState } from '@/components/admin/finance/accounting/shared';

interface AdminAccountingJournalDetailsErrorProps {
  readonly error: Error & {
    readonly digest?: string;
  };
  readonly reset: () => void;
}

export default function AdminAccountingJournalDetailsError({
  error,
  reset,
}: AdminAccountingJournalDetailsErrorProps) {
  return (
    <AccountingErrorState
      title="Unable to load accounting journal"
      description={
        error.digest
          ? `An unexpected error occurred while loading this journal. Reference: ${error.digest}`
          : 'An unexpected error occurred while loading this journal. Please try again.'
      }
      retryAction={{
        label: 'Try again',
        onClick: reset,
      }}
    />
  );
}