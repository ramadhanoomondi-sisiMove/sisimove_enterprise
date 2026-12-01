'use client';

import { AccountingErrorState } from '@/components/admin/finance/accounting/shared';

interface AdminAccountingPeriodDetailsErrorProps {
  readonly error: Error & {
    readonly digest?: string;
  };
  readonly reset: () => void;
}

export default function AdminAccountingPeriodDetailsError({
  error,
  reset,
}: AdminAccountingPeriodDetailsErrorProps) {
  return (
    <AccountingErrorState
      title="Unable to load accounting period"
      description={
        error.digest
          ? `An unexpected error occurred while loading this accounting period. Reference: ${error.digest}`
          : 'An unexpected error occurred while loading this accounting period. Please try again.'
      }
      retryAction={{
        label: 'Try again',
        onClick: reset,
      }}
    />
  );
}