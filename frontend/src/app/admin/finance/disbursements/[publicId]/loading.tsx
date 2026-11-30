// src/app/admin/finance/disbursements/[publicId]/loading.tsx

// -----------------------------------------------------------------------------
// sisiMove Admin — Disbursement Details Loading State
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display a loading placeholder while the disbursement details route loads.
// - Preserve the visual structure of the details page during loading.
//
// Architecture:
// - Route-level loading boundary managed by Next.js.
// - Does not fetch disbursement data.
// - Uses the same visual layout proportions as the details page.
// -----------------------------------------------------------------------------

import { DisbursementLoadingState } from '@/components/admin/finance/disbursements/shared';

export default function DisbursementDetailsLoading() {
  return (
    <div className="space-y-6">
      <DisbursementLoadingState rows={6} />
    </div>
  );
}