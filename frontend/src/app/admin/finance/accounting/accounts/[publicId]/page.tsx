import { AccountingPageContainer } from '@/components/admin/finance/accounting/layout';
import { AccountingAccountDetailsContainer } from '@/components/admin/finance/accounting/accounts/details';

interface Props {
  readonly params: {
    readonly publicId: string;
  };
}

export default function AdminAccountingAccountPage({ params }: Props) {
  return (
    <AccountingPageContainer size="2xl" className="py-6">
      <AccountingAccountDetailsContainer
        accountPublicId={params.publicId}
      />
    </AccountingPageContainer>
  );
}