import { AccountingPageContainer } from '@/components/admin/finance/accounting/layout';
import { AccountingJournalDirectoryContainer } from '@/components/admin/finance/accounting/journals/directory';

export default function AdminAccountingJournalsPage() {
  return (
    <AccountingPageContainer size="2xl" className="py-6">
      <AccountingJournalDirectoryContainer />
    </AccountingPageContainer>
  );
}