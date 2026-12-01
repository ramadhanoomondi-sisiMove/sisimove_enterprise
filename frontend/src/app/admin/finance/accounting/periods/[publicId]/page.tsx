import { AccountingPageContainer } from '@/components/admin/finance/accounting/layout';
import { AccountingPeriodDetailsContainer } from '@/components/admin/finance/accounting/periods/details/AccountingPeriodDetailsContainer';

interface AdminAccountingPeriodPageProps {
  readonly params: {
    readonly publicId: string;
  };
}

export default function AdminAccountingPeriodPage({
  params,
}: AdminAccountingPeriodPageProps) {
  return (
    <AccountingPageContainer size="2xl" className="py-6">
      <AccountingPeriodDetailsContainer
        periodPublicId={params.publicId}
      />
    </AccountingPageContainer>
  );
}