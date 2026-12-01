import { AccountingPageContainer } from '@/components/admin/finance/accounting/layout';
import { AccountingJournalDetailsContainer } from '@/components/admin/finance/accounting/journals/details';

interface AdminAccountingJournalPageProps {
  readonly params: {
    readonly publicId: string;
  };
}

export default function AdminAccountingJournalPage({
  params,
}: AdminAccountingJournalPageProps) {
  return (
    <AccountingPageContainer size="2xl" className="py-6">
      <AccountingJournalDetailsContainer
        journalPublicId={params.publicId}
      />
    </AccountingPageContainer>
  );
}