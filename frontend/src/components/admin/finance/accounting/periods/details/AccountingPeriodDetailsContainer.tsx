'use client';

import { useState } from 'react';

import {
  useAdminAccountingPeriod,
} from '@/features/admin/finance/accounting/hooks/useAdminAccountingPeriod';

import {
  AccountingErrorState,
  AccountingLoadingState,
} from '../../shared';

import { AccountingPeriodCloseDialog } from '../../operations/periods/AccountingPeriodCloseDialog';

import { AccountingPeriodDetailsLayout } from './AccountingPeriodDetailsLayout';

export interface AccountingPeriodDetailsContainerProps {
  readonly periodPublicId: string;
}

export function AccountingPeriodDetailsContainer({
  periodPublicId,
}: AccountingPeriodDetailsContainerProps) {
  const [isCloseDialogOpen, setIsCloseDialogOpen] = useState(false);

  const periodQuery = useAdminAccountingPeriod(periodPublicId);

  if (periodQuery.isPending) {
    return (
      <AccountingLoadingState
        rows={6}
        label="Loading accounting period details..."
      />
    );
  }

  if (periodQuery.isError) {
    return (
      <AccountingErrorState
        title="Unable to load accounting period"
        description="The accounting period details could not be retrieved. Please try again."
        retryAction={{
          label: 'Try again',
          onClick: () => void periodQuery.refetch(),
        }}
      />
    );
  }

  const period = periodQuery.data;

  if (!period) {
    return (
      <AccountingErrorState
        title="Accounting period not found"
        description="The requested accounting period does not exist or is no longer available."
      />
    );
  }

  return (
    <>
      <AccountingPeriodDetailsLayout
        period={period}
        onClose={() => setIsCloseDialogOpen(true)}
      />

      <AccountingPeriodCloseDialog
        open={isCloseDialogOpen}
        onOpenChange={setIsCloseDialogOpen}
        period={period}
      />
    </>
  );
}