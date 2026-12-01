
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Disbursement Details Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Resolve the disbursement public ID from the route.
// - Load the disbursement through the details query hook.
// - Display loading and error states.
// - Render the disbursement details layout.
// - Coordinate disbursement operation dialogs.
// - Execute operations through the existing operations hook.
// - Refresh disbursement details after successful operations.
//
// Architecture:
// - The query hook owns API access and server-state caching.
// - The operations hook owns disbursement mutations.
// - This page coordinates operation dialogs and mutations.
// - The details layout owns presentation and panel composition.
// - All operations remain visible in the frontend.
// - Backend endpoints enforce role permissions and lifecycle rules.
// - No frontend operation eligibility calculations are performed.
// - Dialog components own their confirmation interfaces.
// -----------------------------------------------------------------------------

import { useState } from 'react';

import { useParams } from 'next/navigation';

import {
  useAdminDisbursement,
  useAdminDisbursementOperations,
} from '@/features/admin/finance/disbursements';

import type {
  ProcessAdminDisbursementRequest,
  CompleteAdminDisbursementRequest,
  FailAdminDisbursementRequest,
  CancelAdminDisbursementRequest,
} from '@/features/admin/finance/disbursements/models';

import {
  DisbursementDetailsLayout,
} from '@/components/admin/finance/disbursements/details';

import {
  DisbursementLoadingState,
  DisbursementErrorState,
} from '@/components/admin/finance/disbursements/shared';

import {
  DisbursementProcessDialog,
  DisbursementCompleteDialog,
  DisbursementFailDialog,
  DisbursementCancelDialog,
} from '@/components/admin/finance/disbursements/operations';

import type {
  DisbursementAction,
} from '@/components/admin/finance/disbursements/operations';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

type ActiveDisbursementDialog = DisbursementAction | null;

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

function getOperationErrorMessage(
  error: unknown,
): string | undefined {
  if (error instanceof Error) {
    return error.message;
  }

  return undefined;
}

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export default function DisbursementDetailsPage() {
  const params = useParams<{ publicId: string }>();

  const publicId = params.publicId;

  // ---------------------------------------------------------------------------
  // Dialog State
  // ---------------------------------------------------------------------------

  const [activeDialog, setActiveDialog] =
    useState<ActiveDisbursementDialog>(null);

  // ---------------------------------------------------------------------------
  // Disbursement Query
  // ---------------------------------------------------------------------------

  const {
    disbursement,
    isLoading,
    isError,
    error,
    refetch,
  } = useAdminDisbursement(publicId);

  // ---------------------------------------------------------------------------
  // Disbursement Operations
  // ---------------------------------------------------------------------------

  const {
    process,
    complete,
    fail,
    cancel,
  } = useAdminDisbursementOperations();

  // ---------------------------------------------------------------------------
  // Dialog Coordination
  // ---------------------------------------------------------------------------

  const handleAction = (action: DisbursementAction): void => {
    setActiveDialog(action);
  };

  const handleCloseDialog = (): void => {
    setActiveDialog(null);
  };

  // ---------------------------------------------------------------------------
  // Process Operation
  // ---------------------------------------------------------------------------

  const handleProcess = async (
    request: ProcessAdminDisbursementRequest,
  ): Promise<void> => {
    try {
      await process.mutateAsync(request);

      setActiveDialog(null);

      await refetch();
    } catch {
      // Keep the dialog open so the user can review the mutation error.
      // The error is presented through process.error.
    }
  };

  // ---------------------------------------------------------------------------
  // Complete Operation
  // ---------------------------------------------------------------------------

  const handleComplete = async (
    request: CompleteAdminDisbursementRequest,
  ): Promise<void> => {
    try {
      await complete.mutateAsync(request);

      setActiveDialog(null);

      await refetch();
    } catch {
      // Keep the dialog open so the user can review the mutation error.
      // The error is presented through complete.error.
    }
  };

  // ---------------------------------------------------------------------------
  // Fail Operation
  // ---------------------------------------------------------------------------

  const handleFail = async (
    request: FailAdminDisbursementRequest,
  ): Promise<void> => {
    try {
      await fail.mutateAsync(request);

      setActiveDialog(null);

      await refetch();
    } catch {
      // Keep the dialog open so the user can review the mutation error.
      // The error is presented through fail.error.
    }
  };

  // ---------------------------------------------------------------------------
  // Cancel Operation
  // ---------------------------------------------------------------------------

  const handleCancel = async (
    request: CancelAdminDisbursementRequest,
  ): Promise<void> => {
    try {
      await cancel.mutateAsync(request);

      setActiveDialog(null);

      await refetch();
    } catch {
      // Keep the dialog open so the user can review the mutation error.
      // The error is presented through cancel.error.
    }
  };

  // ---------------------------------------------------------------------------
  // Loading State
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return (
      <DisbursementLoadingState
        rows={6}
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Query Error State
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
  // Not Found State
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
  // Disbursement Details and Operation Dialogs
  // ---------------------------------------------------------------------------

  return (
    <>
      {/* ------------------------------------------------------------------ */}
      {/* Details Layout                                                     */}
      {/* ------------------------------------------------------------------ */}

      <DisbursementDetailsLayout
        disbursement={disbursement}
        onAction={handleAction}
      />

      {/* ------------------------------------------------------------------ */}
      {/* Process Dialog                                                     */}
      {/* ------------------------------------------------------------------ */}

      <DisbursementProcessDialog
        open={activeDialog === 'process'}
        disbursementPublicId={disbursement.publicId}
        onConfirm={handleProcess}
        onClose={handleCloseDialog}
        isSubmitting={process.isPending}
        errorMessage={getOperationErrorMessage(process.error)}
      />

      {/* ------------------------------------------------------------------ */}
      {/* Complete Dialog                                                    */}
      {/* ------------------------------------------------------------------ */}

      <DisbursementCompleteDialog
        open={activeDialog === 'complete'}
        disbursementPublicId={disbursement.publicId}
        onConfirm={handleComplete}
        onClose={handleCloseDialog}
        isSubmitting={complete.isPending}
        errorMessage={getOperationErrorMessage(complete.error)}
      />

      {/* ------------------------------------------------------------------ */}
      {/* Fail Dialog                                                        */}
      {/* ------------------------------------------------------------------ */}

      <DisbursementFailDialog
        open={activeDialog === 'fail'}
        disbursementPublicId={disbursement.publicId}
        onConfirm={handleFail}
        onClose={handleCloseDialog}
        isSubmitting={fail.isPending}
        errorMessage={getOperationErrorMessage(fail.error)}
      />

      {/* ------------------------------------------------------------------ */}
      {/* Cancel Dialog                                                      */}
      {/* ------------------------------------------------------------------ */}

      <DisbursementCancelDialog
        open={activeDialog === 'cancel'}
        disbursementPublicId={disbursement.publicId}
        onConfirm={handleCancel}
        onClose={handleCloseDialog}
        isSubmitting={cancel.isPending}
        errorMessage={getOperationErrorMessage(cancel.error)}
      />
    </>
  );
}
