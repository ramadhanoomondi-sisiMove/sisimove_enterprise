
'use client';

import {
  useMemo,
} from 'react';

import {
  CommissionPageContainer,
  CommissionDetailHeader,
} from '@/components/admin/finance/commissions/layout';

import {
  DisbursementDirectory,
} from '@/components/admin/finance/disbursements';

import {
  DisbursementOverview,
} from '@/components/admin/finance/disbursements';

import {
  ADMIN_DISBURSEMENT_SORT_FIELD,
  type AdminDisbursementQuery,
} from '@/features/admin/finance/disbursements/models';

// -----------------------------------------------------------------------------
// Page
// -----------------------------------------------------------------------------

export default function AdminDisbursementsPage() {
  const overviewQuery = useMemo<AdminDisbursementQuery>(
    () => ({
      skip: 0,
      take: 20,
      sortBy: ADMIN_DISBURSEMENT_SORT_FIELD.REQUESTED_AT,
      sortDirection: 'desc',
    }),
    [],
  );

  return (
    <CommissionPageContainer size="2xl" className="py-6">
      <div className="space-y-8">

        {/* Page Header */}
        <CommissionDetailHeader
          eyebrow="FINANCE CONTROL CENTER"
          title="Financial Disbursements"
          description="Monitor outgoing financial disbursements, review their execution attempts, and track payment delivery across the sisiMove platform."
        />

        {/* Disbursement Overview */}
        <DisbursementOverview query={overviewQuery} />

        {/* Disbursement Directory */}
        <DisbursementDirectory />

      </div>
    </CommissionPageContainer>
  );
}
