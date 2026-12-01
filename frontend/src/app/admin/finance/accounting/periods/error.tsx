'use client';

import { AccountingErrorState } from '@/components/admin/finance/accounting/shared';

interface AdminAccountingPeriodsErrorProps {
  readonly error: Error & {
    readonly digest?: string;
  };
  readonly reset: () => void;
}

export default function AdminAccountingPeriodsError({
  error,
  reset,
}: AdminAccountingPeriodsErrorProps) {
  return (
    <AccountingErrorState
      title="Unable to load accounting periods"
      description={
        error.digest
          ? `An unexpected error occurred while loading accounting periods. Reference: ${error.digest}`
          : 'An unexpected error occurred while loading accounting periods. Please try again.'
      }
      retryAction={{
        label: 'Try again',
        onClick: reset,
      }}
    />
  );
}