
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Recovery Details Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Retrieve a Recovery by its public ID.
// - Display Recovery details and lifecycle information.
// - Support Recovery completion, cancellation and expiry evaluation.
// - Confirm lifecycle operations before submission.
// - Display operation success and error feedback.
//
// Architecture:
// - useAdminRecovery owns detail retrieval.
// - useAdminRecoveryOperations owns lifecycle mutations.
// - RecoveryDetailHeader displays Recovery information and actions.
// - RecoveryOperationActions presents lifecycle actions.
// - RecoveryOperationConfirmation handles operation confirmation.
// - RecoveryOperationFeedback displays operation results.
// - RecoveryDetailsLayout owns details presentation.
//
// Important:
// - The backend derives the authenticated Identity.
// - Recovery public IDs are references, not authorization credentials.
// - Recovery tokens and token hashes are never exposed.
// - The backend validates every lifecycle operation.
// - Expiry evaluation sends referenceDate, not expiresAt.
// - The frontend does not independently determine lifecycle eligibility.
//
// -----------------------------------------------------------------------------

import { useState } from 'react';
import { useParams } from 'next/navigation';

// -----------------------------------------------------------------------------
// UI
// -----------------------------------------------------------------------------

import {
  Button,
} from '@/components/ui';

// -----------------------------------------------------------------------------
// Hooks
// -----------------------------------------------------------------------------

import {
  useAdminRecovery,
} from '@/features/admin/security/recoveries/hooks/useAdminRecovery';

import {
  useAdminRecoveryOperations,
} from '@/features/admin/security/recoveries/hooks/useAdminRecoveryOperations';

// -----------------------------------------------------------------------------
// Layout
// -----------------------------------------------------------------------------

import {
  RecoveryPageContainer,
  RecoveryDetailHeader,
} from '@/components/admin/security/recoveries/layout';

// -----------------------------------------------------------------------------
// Details
// -----------------------------------------------------------------------------

import {
  RecoveryDetailsLayout,
} from '@/components/admin/security/recoveries/details';

// -----------------------------------------------------------------------------
// Shared
// -----------------------------------------------------------------------------

import {
  RecoveryLoadingState,
} from '@/components/admin/security/recoveries/shared';

// -----------------------------------------------------------------------------
// Operations
// -----------------------------------------------------------------------------

import {
  RecoveryOperationActions,
  RecoveryOperationConfirmation,
} from '@/components/admin/security/recoveries/operations';

import type {
  RecoveryOperationAction,
} from '@/components/admin/security/recoveries/operations';

// -----------------------------------------------------------------------------
// Feedback
// -----------------------------------------------------------------------------

import {
  RecoveryInlineAlert,
  RecoveryOperationFeedback,
} from '@/components/admin/security/recoveries';

// =============================================================================
// Types
// =============================================================================

interface RecoveryOperationFeedbackState {
  status: 'success' | 'error';
  title: string;
  description: string;
}

// =============================================================================
// Helpers
// =============================================================================

function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }

  return 'The recovery operation could not be completed. Please try again.';
}

function getOperationTitle(
  action: RecoveryOperationAction,
): string {
  switch (action) {
    case 'complete':
      return 'Complete recovery';

    case 'cancel':
      return 'Cancel recovery';

    case 'expire':
      return 'Evaluate recovery expiry';
  }
}

function getOperationDescription(
  action: RecoveryOperationAction,
): string {
  switch (action) {
    case 'complete':
      return 'Are you sure you want to mark this recovery request as completed? The backend will validate whether this operation is permitted.';

    case 'cancel':
      return 'Are you sure you want to cancel this recovery request? The backend will validate whether this operation is permitted.';

    case 'expire':
      return 'This will ask the backend to evaluate the recovery expiry using the current reference date. The backend will determine whether the recovery should be marked as expired.';
  }
}

function getOperationConfirmLabel(
  action: RecoveryOperationAction,
): string {
  switch (action) {
    case 'complete':
      return 'Complete recovery';

    case 'cancel':
      return 'Cancel recovery';

    case 'expire':
      return 'Evaluate expiry';
  }
}

// =============================================================================
// Page
// =============================================================================

export default function AdminRecoveryDetailsPage() {
  const params = useParams<{ publicId: string }>();

  const publicId = params.publicId;

  // ---------------------------------------------------------------------------
  // Local state
  // ---------------------------------------------------------------------------

  const [pendingAction, setPendingAction] =
    useState<RecoveryOperationAction | null>(null);

  const [operationFeedback, setOperationFeedback] =
    useState<RecoveryOperationFeedbackState | null>(null);

  // ---------------------------------------------------------------------------
  // Recovery query
  // ---------------------------------------------------------------------------

  const {
    recovery,
    isLoading,
    isError,
    error,
    refetch,
  } = useAdminRecovery(publicId);

  // ---------------------------------------------------------------------------
  // Recovery operations
  // ---------------------------------------------------------------------------

  const {
    completeRecoveryAsync,
    cancelRecoveryAsync,
    expireRecoveryAsync,
    isCompletingRecovery,
    isCancellingRecovery,
    isExpiringRecovery,
  } = useAdminRecoveryOperations();

  const isOperationPending =
    isCompletingRecovery ||
    isCancellingRecovery ||
    isExpiringRecovery;

  // ---------------------------------------------------------------------------
  // Open operation confirmation
  // ---------------------------------------------------------------------------

  const handleOpenOperation = (
    action: RecoveryOperationAction,
  ): void => {
    if (isOperationPending) {
      return;
    }

    setOperationFeedback(null);
    setPendingAction(action);
  };

  // ---------------------------------------------------------------------------
  // Close operation confirmation
  // ---------------------------------------------------------------------------

  const handleCancelConfirmation = (): void => {
    if (isOperationPending) {
      return;
    }

    setPendingAction(null);
  };

  // ---------------------------------------------------------------------------
  // Execute selected operation
  // ---------------------------------------------------------------------------

  const handleConfirmOperation = async (): Promise<void> => {
    if (!recovery || !pendingAction || isOperationPending) {
      return;
    }

    const action = pendingAction;

    setOperationFeedback(null);

    try {
      // -----------------------------------------------------------------------
      // Complete recovery
      // -----------------------------------------------------------------------

      if (action === 'complete') {
        await completeRecoveryAsync({
          recoveryPublicId: recovery.publicId,
          payload: {
            completedAt: new Date().toISOString(),
          },
        });
      }

      // -----------------------------------------------------------------------
      // Cancel recovery
      // -----------------------------------------------------------------------

      if (action === 'cancel') {
        await cancelRecoveryAsync({
          recoveryPublicId: recovery.publicId,
          payload: {
            cancelledAt: new Date().toISOString(),
          },
        });
      }

      // -----------------------------------------------------------------------
      // Evaluate recovery expiry
      // -----------------------------------------------------------------------

      if (action === 'expire') {
        await expireRecoveryAsync({
          recoveryPublicId: recovery.publicId,
          payload: {
            referenceDate: new Date().toISOString(),
          },
        });
      }

      // -----------------------------------------------------------------------
      // Success feedback
      // -----------------------------------------------------------------------

      setPendingAction(null);

      setOperationFeedback({
        status: 'success',
        title: `${getOperationTitle(action)} successful`,
        description:
          'The backend accepted the operation. Recovery information is being refreshed.',
      });
    } catch (operationError) {
      // -----------------------------------------------------------------------
      // Error feedback
      // -----------------------------------------------------------------------

      setPendingAction(null);

      setOperationFeedback({
        status: 'error',
        title: `${getOperationTitle(action)} failed`,
        description: getErrorMessage(operationError),
      });
    }
  };

  // ---------------------------------------------------------------------------
  // Loading
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return (
      <RecoveryPageContainer className="py-6">
        <div className="space-y-6">
          <div className="space-y-1">
            <h1 className="text-xl font-semibold text-[var(--foreground)]">
              Recovery Details
            </h1>

            <p className="text-sm text-[var(--foreground-muted)]">
              Loading recovery information...
            </p>
          </div>

          <RecoveryLoadingState variant="detail" />
        </div>
      </RecoveryPageContainer>
    );
  }

  // ---------------------------------------------------------------------------
  // Query error
  // ---------------------------------------------------------------------------

  if (isError || !recovery) {
    return (
      <RecoveryPageContainer className="py-6">
        <div className="space-y-6">
          <div className="space-y-1">
            <h1 className="text-xl font-semibold text-[var(--foreground)]">
              Recovery Details
            </h1>

            <p className="text-sm text-[var(--foreground-muted)]">
              Review the details, usability and lifecycle information of a recovery request.
            </p>
          </div>

          <RecoveryInlineAlert
            tone="danger"
            title="Unable to load recovery"
            description={getErrorMessage(error)}
          />

          <div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => void refetch()}
            >
              Retry
            </Button>
          </div>
        </div>
      </RecoveryPageContainer>
    );
  }

  // ---------------------------------------------------------------------------
  // Recovery details
  // ---------------------------------------------------------------------------

  return (
    <RecoveryPageContainer className="py-6">
      <div className="space-y-6">
        {/* Recovery header and lifecycle actions */}

        <RecoveryDetailHeader
          recovery={recovery}
          actions={
            <RecoveryOperationActions
              canComplete
              canCancel
              canEvaluateExpiry
              isSubmitting={isOperationPending}
              activeOperation={
                isCompletingRecovery
                  ? 'complete'
                  : isCancellingRecovery
                    ? 'cancel'
                    : isExpiringRecovery
                      ? 'expire'
                      : null
              }
              onComplete={() => handleOpenOperation('complete')}
              onCancel={() => handleOpenOperation('cancel')}
              onEvaluateExpiry={() => handleOpenOperation('expire')}
            />
          }
        />

        {/* Operation feedback */}

        {operationFeedback && (
          <RecoveryOperationFeedback
            status={operationFeedback.status}
            title={operationFeedback.title}
            description={operationFeedback.description}
            onDismiss={() => setOperationFeedback(null)}
          />
        )}

        {/* Recovery information */}

        <RecoveryDetailsLayout
          recovery={recovery}
        />

        {/* Operation confirmation */}

        {pendingAction && (
          <RecoveryOperationConfirmation
            open={Boolean(pendingAction)}
            title={getOperationTitle(pendingAction)}
            description={getOperationDescription(pendingAction)}
            confirmLabel={getOperationConfirmLabel(pendingAction)}
            tone={
              pendingAction === 'cancel'
                ? 'danger'
                : pendingAction === 'complete'
                  ? 'success'
                  : 'warning'
            }
            isLoading={isOperationPending}
            onConfirm={() => void handleConfirmOperation()}
            onCancel={handleCancelConfirmation}
          />
        )}
      </div>
    </RecoveryPageContainer>
  );
}
