
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Earning Commission Details Container
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Provide the page-level layout.
// - Provide navigation back to the previous page.
// - Pass the earning commission public ID to the details layout.
//
// Architecture:
// - Details layout owns data fetching and operations.
// - Backend owns lifecycle eligibility and transitions.
// - No duplicate queries or business rules.
// -----------------------------------------------------------------------------

import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui';
import { CommissionPageContainer } from '../layout/CommissionPageContainer';
import { EarningCommissionDetailsLayout } from './EarningCommissionDetailsLayout';

export interface EarningCommissionDetailsContainerProps {
  readonly commissionPublicId: string;
}

export function EarningCommissionDetailsContainer({
  commissionPublicId,
}: EarningCommissionDetailsContainerProps) {
  const router = useRouter();

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
      return;
    }

    router.push('/admin/finance/commissions');
  };

  return (
    <CommissionPageContainer>
      <div className="mb-4">
        <Button
          type="button"
          variant="outline"
          onClick={handleBack}
        >
          ← Back
        </Button>
      </div>

      <EarningCommissionDetailsLayout
        commissionPublicId={commissionPublicId}
      />
    </CommissionPageContainer>
  );
}

export default EarningCommissionDetailsContainer;
