import { AccountingPageContainer } from '@/components/admin/accounting/layout';
import { AccountingAccountDirectoryContainer } from '@/components/admin/accounting/accounts/directory';

export default function AdminAccountingAccountsPage() {
  return (
    <AccountingPageContainer size="2xl" className="py-6">
      <AccountingAccountDirectoryContainer />
    </AccountingPageContainer>
  );
}