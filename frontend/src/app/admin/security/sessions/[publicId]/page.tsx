
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Session Details Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Retrieve a Session by its public ID.
// - Display Session details and lifecycle information.
// - Support Session revocation and expiry.
// - Display operation feedback.
// - Reuse existing Session operation components and hooks.
//
// Architecture:
// - useAdminSession owns detail retrieval.
// - useAdminSessionOperations owns lifecycle mutations.
// - SessionDetailsLayout owns details presentation.
// - Backend permissions and lifecycle rules remain authoritative.
//
// -----------------------------------------------------------------------------

import { useState } from 'react';
import { useParams } from 'next/navigation';

import type {
  AdminSession,
} from '@/features/admin/security/sessions/models/admin-session.model';

import {
  AdminSessionOperation,
  AdminSessionRevocationReason,
} from '@/features/admin/security/sessions/models/admin-session.enums';

import type {
  AdminSessionOperationFeedback,
} from '@/features/admin/security/sessions/models/admin-session-operations.model';

// -----------------------------------------------------------------------------
// UI
// -----------------------------------------------------------------------------

import { Button } from '@/components/ui';

// -----------------------------------------------------------------------------
// Hooks
// -----------------------------------------------------------------------------

import {
  useAdminSession,
} from '@/features/admin/security/sessions/hooks/useAdminSession';

import {
  useAdminSessionOperations,
} from '@/features/admin/security/sessions/hooks/useAdminSessionOperations';

// -----------------------------------------------------------------------------
// Layout
// -----------------------------------------------------------------------------

import {
  SessionPageContainer,
  SessionDetailHeader,
} from '@/components/admin/security/sessions/layout';

// -----------------------------------------------------------------------------
// Details
// -----------------------------------------------------------------------------

import {
  SessionDetailsLayout,
} from '@/components/admin/security/sessions/details/SessionDetailsLayout';

// -----------------------------------------------------------------------------
// Shared
// -----------------------------------------------------------------------------

import {
  SessionLoadingState,
} from '@/components/admin/security/sessions/shared';

// -----------------------------------------------------------------------------
// Operations
// -----------------------------------------------------------------------------

import {
  SessionActionsMenu,
} from '@/components/admin/security/sessions/operations/SessionActionsMenu';

import {
  SessionExpireDialog,
} from '@/components/admin/security/sessions/operations/SessionExpireDialog';

import {
  SessionRevokeDialog,
} from '@/components/admin/security/sessions/operations/SessionRevokeDialog';

import {
  SessionOperationFeedback,
} from '@/components/admin/security/sessions/operations/SessionOperationFeedback';

// -----------------------------------------------------------------------------
// Feedback
// -----------------------------------------------------------------------------

import {
  SessionInlineAlert,
} from '@/components/admin/security/sessions/feedback/SessionInlineAlert';

// =============================================================================
// Types
// =============================================================================

type ActiveDialog = 'revoke' | 'expire' | null;

// =============================================================================
// Helpers
// =============================================================================

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return 'The session operation could not be completed. Please try again.';
}

// =============================================================================
// Page
// =============================================================================

export default function AdminSessionDetailsPage() {
  const params = useParams<{ publicId: string }>();
  const publicId = params.publicId;

  // ---------------------------------------------------------------------------
  // Session query
  // ---------------------------------------------------------------------------

  const {
    session,
    isLoading,
    isError,
    error,
    refetch,
  } = useAdminSession(publicId);

  // ---------------------------------------------------------------------------
  // Session operations
  // ---------------------------------------------------------------------------

  const {
    revokeSessionAsync,
    expireSessionAsync,
    isRevokingSession,
    isExpiringSession,
  } = useAdminSessionOperations();

  // ---------------------------------------------------------------------------
  // Operation state
  // ---------------------------------------------------------------------------

  const [selectedSession, setSelectedSession] =
    useState<AdminSession | null>(null);

  const [activeDialog, setActiveDialog] =
    useState<ActiveDialog>(null);

  const [operationFeedback, setOperationFeedback] =
    useState<AdminSessionOperationFeedback | null>(null);

  const isOperationPending =
    isRevokingSession || isExpiringSession;

  // ---------------------------------------------------------------------------
  // Open operation dialogs
  // ---------------------------------------------------------------------------

  const openRevokeDialog = (targetSession: AdminSession) => {
    setOperationFeedback(null);
    setSelectedSession(targetSession);
    setActiveDialog('revoke');
  };

  const openExpireDialog = (targetSession: AdminSession) => {
    setOperationFeedback(null);
    setSelectedSession(targetSession);
    setActiveDialog('expire');
  };

  // ---------------------------------------------------------------------------
  // Close operation dialogs
  // ---------------------------------------------------------------------------

  const closeOperationDialog = () => {
    if (isOperationPending) {
      return;
    }

    setActiveDialog(null);
    setSelectedSession(null);
  };

  // ---------------------------------------------------------------------------
  // Revoke session
  // ---------------------------------------------------------------------------

  const handleRevokeSession = async (
    reason: AdminSessionRevocationReason,
  ) => {
    if (!selectedSession || isOperationPending) {
      return;
    }

    try {
      await revokeSessionAsync({
        publicId: selectedSession.publicId,
        payload: {
          revokedAt: new Date().toISOString(),
          reason,
          causationId: crypto.randomUUID(),
        },
      });

      setOperationFeedback({
        state: 'success',
        operation: AdminSessionOperation.REVOKE,
        message: 'The session has been revoked successfully.',
      });

      setActiveDialog(null);
      setSelectedSession(null);
    } catch (operationError) {
      setOperationFeedback({
        state: 'error',
        operation: AdminSessionOperation.REVOKE,
        message: getErrorMessage(operationError),
      });
    }
  };

  // ---------------------------------------------------------------------------
  // Expire session
  // ---------------------------------------------------------------------------

  const handleExpireSession = async (
    referenceDate: string,
  ) => {
    if (!selectedSession || isOperationPending) {
      return;
    }

    try {
      await expireSessionAsync({
        publicId: selectedSession.publicId,
        payload: {
          referenceDate,
          causationId: crypto.randomUUID(),
        },
      });

      setOperationFeedback({
        state: 'success',
        operation: AdminSessionOperation.EXPIRE,
        message: 'The session has been expired successfully.',
      });

      setActiveDialog(null);
      setSelectedSession(null);
    } catch (operationError) {
      setOperationFeedback({
        state: 'error',
        operation: AdminSessionOperation.EXPIRE,
        message: getErrorMessage(operationError),
      });
    }
  };

  // ---------------------------------------------------------------------------
  // Loading
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return (
      <SessionPageContainer className="py-6">
        <div className="space-y-6">
          <SessionDetailHeader
            title="Session Details"
            description="Loading session information..."
          />

          <SessionLoadingState />
        </div>
      </SessionPageContainer>
    );
  }

  // ---------------------------------------------------------------------------
  // Query error
  // ---------------------------------------------------------------------------

  if (isError || !session) {
    return (
      <SessionPageContainer className="py-6">
        <div className="space-y-6">
          <SessionDetailHeader
            title="Session Details"
            description="Review the details and lifecycle information of an authenticated session."
          />

          <SessionInlineAlert
            variant="danger"
            title="Unable to load session"
          >
            <div className="space-y-3">
              <p>{getErrorMessage(error)}</p>

              <Button
                size="sm"
                variant="outline"
                onClick={() => void refetch()}
              >
                Retry
              </Button>
            </div>
          </SessionInlineAlert>
        </div>
      </SessionPageContainer>
    );
  }

  // ---------------------------------------------------------------------------
  // Session details
  // ---------------------------------------------------------------------------

  return (
    <SessionPageContainer className="py-6">
      <div className="space-y-6">
        {/* Session header and operations */}
        <SessionDetailHeader
          title="Session Details"
          description="Review session identity, device context, activity, lifecycle, expiry and security information."
          actions={
            <SessionActionsMenu
              session={session}
              onRevoke={openRevokeDialog}
              onExpire={openExpireDialog}
              disabled={isOperationPending}
            />
          }
        />

        {/* Operation feedback */}
        {operationFeedback && (
          <SessionOperationFeedback
            feedback={operationFeedback}
            onDismiss={() => setOperationFeedback(null)}
          />
        )}

        {/* Session information */}
        <SessionDetailsLayout session={session} />

        {/* Revoke confirmation */}
        {selectedSession && activeDialog === 'revoke' && (
          <SessionRevokeDialog
            open
            session={selectedSession}
            isPending={isRevokingSession}
            onClose={closeOperationDialog}
            onConfirm={handleRevokeSession}
          />
        )}

        {/* Expire confirmation */}
        {selectedSession && activeDialog === 'expire' && (
          <SessionExpireDialog
            open
            session={selectedSession}
            isPending={isExpiringSession}
            onClose={closeOperationDialog}
            onConfirm={handleExpireSession}
          />
        )}
      </div>
    </SessionPageContainer>
  );
}
