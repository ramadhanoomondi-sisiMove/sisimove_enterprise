'use client';

import { useState } from 'react';

import { AccountingAccountDetailsLayout } from './AccountingAccountDetailsLayout';
import type { AccountingAccountLifecycleAction } from './AccountingAccountLifecyclePanel';

import { AccountingAccountUpdateDialog } from '../../operations/accounts/AccountingAccountUpdateDialog';
import { AccountingAccountActivateDialog } from '../../operations/accounts/AccountingAccountActivateDialog';
import { AccountingAccountInactivateDialog } from '../../operations/accounts/AccountingAccountInactivateDialog';
import { AccountingAccountCloseDialog } from '../../operations/accounts/AccountingAccountCloseDialog';

import { AccountingLoadingState, AccountingErrorState } from '../../shared';

import { useAdminAccountingAccount } from '@/features/admin/finance/accounting/hooks/useAdminAccountingAccount';
import { useAdminAccountingAccountOperations } from '@/features/admin/finance/accounting/hooks/useAdminAccountingAccountOperations';

interface Props {
  readonly accountPublicId: string;
}

export function AccountingAccountDetailsContainer({
  accountPublicId,
}: Props) {
  const accountQuery = useAdminAccountingAccount(accountPublicId);
  const operations = useAdminAccountingAccountOperations();

  const [updateOpen, setUpdateOpen] = useState(false);
  const [lifecycleAction, setLifecycleAction] =
    useState<AccountingAccountLifecycleAction | null>(null);

  if (accountQuery.isPending) {
    return (
      <AccountingLoadingState
        rows={5}
        label="Loading accounting account details"
      />
    );
  }

  if (accountQuery.isError || !accountQuery.data) {
    return (
      <AccountingErrorState
        title="Unable to load account"
        description="The requested accounting account could not be retrieved."
        retryAction={{
          label: 'Try again',
          onClick: () => {
            void accountQuery.refetch();
          },
        }}
      />
    );
  }

  const account = accountQuery.data;

  return (
    <>
      <AccountingAccountDetailsLayout
        account={account}
        onUpdate={() => setUpdateOpen(true)}
        onLifecycleAction={setLifecycleAction}
        actionsDisabled={operations.isPending}
      />

      <AccountingAccountUpdateDialog
        open={updateOpen}
        onOpenChange={setUpdateOpen}
        account={account}
      />

      <AccountingAccountActivateDialog
        open={lifecycleAction === 'activate'}
        onOpenChange={(open) => {
          if (!open) setLifecycleAction(null);
        }}
        account={account}
      />

      <AccountingAccountInactivateDialog
        open={lifecycleAction === 'inactivate'}
        onOpenChange={(open) => {
          if (!open) setLifecycleAction(null);
        }}
        account={account}
      />

      <AccountingAccountCloseDialog
        open={lifecycleAction === 'close'}
        onOpenChange={(open) => {
          if (!open) setLifecycleAction(null);
        }}
        account={account}
      />
    </>
  );
}