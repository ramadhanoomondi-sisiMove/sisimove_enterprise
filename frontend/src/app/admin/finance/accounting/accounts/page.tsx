import { AccountingPageContainer } from '@/components/admin/finance/accounting/layout';
import { AccountingAccountDirectoryContainer } from '@/components/admin/finance/accounting/accounts/directory';

export default function AdminAccountingAccountsPage() {
  return (
    <AccountingPageContainer size="2xl" className="py-6">
      <AccountingAccountDirectoryContainer />
    </AccountingPageContainer>
  );
}