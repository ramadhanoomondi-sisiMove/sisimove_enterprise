'use client';

import type { AdminAccountingAccount } from '@/features/admin/finance/accounting/models/admin-accounting-account.model';
import { AccountingAccountLifecycleDialog } from './AccountingAccountLifecycleDialog';

interface Props {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly account: AdminAccountingAccount;
}

export function AccountingAccountInactivateDialog(props: Props) {
  return (
    <AccountingAccountLifecycleDialog
      {...props}
      operation="inactivate"
    />
  );
}