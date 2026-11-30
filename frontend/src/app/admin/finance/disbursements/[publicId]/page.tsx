// src/app/admin/finance/disbursements/[publicId]/page.tsx
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Disbursement Details Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Resolve the disbursement public ID from the route.
// - Load the disbursement through the details query hook.
// - Display loading and error states.
// - Render the disbursement details layout when data is available.
//
// Architecture:
// - The query hook owns API access and server-state caching.
// - The details layout owns presentation and panel composition.
// - This page does not perform lifecycle eligibility calculations.
// - Backend permission guards remain authoritative.
// -----------------------------------------------------------------------------

import { useParams } from 'next/navigation';

import {
  useAdminDisbursement,
} from '@/features/admin/finance/disbursements';

import {
  DisbursementDetailsLayout,
} from '@/components/admin/finance/disbursements/details';

import {
  DisbursementLoadingState,
  DisbursementErrorState,
} from '@/components/admin/finance/disbursements/shared';

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export default function DisbursementDetailsPage() {
  const params = useParams<{ publicId: string }>();

  const publicId = params.publicId;

  const {
    disbursement,
    isLoading,
    isError,
    error,
    refetch,
  } = useAdminDisbursement(publicId);

  // ---------------------------------------------------------------------------
  // Loading
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return (
      <DisbursementLoadingState rows={6} />
    );
  }

  // ---------------------------------------------------------------------------
  // Error
  // ---------------------------------------------------------------------------

  if (isError) {
    return (
      <DisbursementErrorState
        onRetry={() => {
          void refetch();
        }}
        description={
          error instanceof Error
            ? error.message
            : 'We could not load the disbursement details. Please try again.'
        }
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Not Found
  // ---------------------------------------------------------------------------

  if (!disbursement) {
    return (
      <DisbursementErrorState
        onRetry={() => {
          void refetch();
        }}
        description="The requested disbursement could not be found."
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Details
  // ---------------------------------------------------------------------------

  return (
    <DisbursementDetailsLayout
      disbursement={disbursement}
      availableActions={[]}
      onAction={() => undefined}
      actionsDisabled
    />
  );
}