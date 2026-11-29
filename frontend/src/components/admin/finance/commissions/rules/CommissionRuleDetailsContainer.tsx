
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Commission Rule Details Container
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Provide the page-level layout.
// - Provide navigation back to the previous page.
// - Pass the rule public ID to the existing details layout.
//
// Architecture:
// - Details layout owns queries and mutations.
// - Backend permission guards remain authoritative.
// - No frontend lifecycle eligibility calculations.
// -----------------------------------------------------------------------------

import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui';
import { CommissionPageContainer } from '../layout/CommissionPageContainer';
import { CommissionRuleDetailsLayout } from './CommissionRuleDetailsLayout';

export interface CommissionRuleDetailsContainerProps {
  readonly rulePublicId: string;
}

export function CommissionRuleDetailsContainer({
  rulePublicId,
}: CommissionRuleDetailsContainerProps) {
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

      <CommissionRuleDetailsLayout
        rulePublicId={rulePublicId}
      />
    </CommissionPageContainer>
  );
}

export default CommissionRuleDetailsContainer;
