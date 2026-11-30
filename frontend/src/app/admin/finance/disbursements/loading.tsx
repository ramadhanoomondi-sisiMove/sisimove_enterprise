/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Financial Disbursements Route Loading
 * -----------------------------------------------------------------------------
 *
 * Provides the loading experience while the financial disbursements route
 * is being rendered.
 *
 * Architecture:
 * - Route-level loading belongs to the Next.js App Router.
 * - Loading presentation is delegated to the disbursement feature.
 * -----------------------------------------------------------------------------
 */

import { DisbursementLoadingState } from '@/components/admin/finance/disbursements/shared';

// =============================================================================
// Route Loading
// =============================================================================

export default function DisbursementsLoading() {
  return (
    <div className="space-y-6">
      <DisbursementLoadingState />
    </div>
  );
}