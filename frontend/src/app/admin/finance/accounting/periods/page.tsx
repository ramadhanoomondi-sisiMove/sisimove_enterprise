import { AccountingPageContainer } from '@/components/admin/finance/accounting/layout';
import { AccountingPeriodDirectoryContainer } from '@/components/admin/finance/accounting/periods/directory/AccountingPeriodDirectoryContainer';

export default function AdminAccountingPeriodsPage() {
  return (
    <AccountingPageContainer size="2xl" className="py-6">
      <AccountingPeriodDirectoryContainer />
    </AccountingPageContainer>
  );
}