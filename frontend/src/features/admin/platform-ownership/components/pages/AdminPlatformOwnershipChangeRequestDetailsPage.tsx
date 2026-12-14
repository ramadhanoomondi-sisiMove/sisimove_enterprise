
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Platform Ownership Change Request Details Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Retrieve an individual ownership change request.
// - Display its complete details and lifecycle timeline.
// - Approve pending ownership change requests.
// - Reject pending ownership change requests with a reason.
// - Cancel pending ownership change requests with a reason.
// - Support manual refresh.
// - Handle mutation loading and error states.
// - Preserve loaded data during background refresh failures.
//
// Security boundaries:
// - The backend derives the acting identity from the authenticated session.
// - Only authorized platform owners can perform ownership operations.
// - Approval does not complete an ownership transfer.
// - Transfer completion remains a separate protected workflow.
// - No direct owner replacement or recovery operation is exposed here.
//
// -----------------------------------------------------------------------------

import { useState } from 'react';

import {
  ArrowLeft,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';

import { Button } from '@/components/ui';

import {
  AdminPlatformOwnershipChangeRequestStatus,
} from '@/features/admin/platform-ownership/models/enums';

import {
  AdminPlatformOwnershipChangeRequestActions,
  AdminPlatformOwnershipChangeRequestDetails,
  AdminPlatformOwnershipChangeRequestTimeline,
} from '@/features/admin/platform-ownership/components/change-requests';

import {
  AdminPlatformOwnershipConfirmDialog,
  AdminPlatformOwnershipErrorState,
  AdminPlatformOwnershipLoadingState,
  AdminPlatformOwnershipSectionHeader,
} from '@/features/admin/platform-ownership/components/shared';

import {
  useAdminPlatformOwnershipChangeRequest,
  useAdminPlatformOwnershipChangeRequestMutations,
} from '@/features/admin/platform-ownership/hooks';

// =============================================================================
// Types
// =============================================================================

export interface AdminPlatformOwnershipChangeRequestDetailsPageProps {
  /**
   * Public identifier of the ownership change request.
   */
  publicId?: string;

  /**
   * Return to the change-request directory.
   */
  onBack?: () => void;

  /**
   * Additional root element classes.
   */
  className?: string;
}

type ChangeRequestAction = 'approve' | 'reject' | 'cancel' | null;

// =============================================================================
// Helpers
// =============================================================================

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return 'The operation could not be completed. Please try again.';
}

// =============================================================================
// Page
// =============================================================================

export function AdminPlatformOwnershipChangeRequestDetailsPage({
  publicId,
  onBack,
  className,
}: AdminPlatformOwnershipChangeRequestDetailsPageProps) {
  // ---------------------------------------------------------------------------
  // Query
  // ---------------------------------------------------------------------------

  const changeRequestQuery =
    useAdminPlatformOwnershipChangeRequest(publicId);

  const request = changeRequestQuery.data;

  // ---------------------------------------------------------------------------
  // Mutations
  // ---------------------------------------------------------------------------

  const {
    approveChangeRequestMutation,
    rejectChangeRequestMutation,
    cancelChangeRequestMutation,

    isApprovingChangeRequest,
    isRejectingChangeRequest,
    isCancellingChangeRequest,
  } = useAdminPlatformOwnershipChangeRequestMutations();

  // ---------------------------------------------------------------------------
  // Local state
  // ---------------------------------------------------------------------------

  const [isRefreshing, setIsRefreshing] = useState(false);

  const [activeAction, setActiveAction] =
    useState<ChangeRequestAction>(null);

  const [actionReason, setActionReason] = useState('');

  const [actionError, setActionError] = useState<string | null>(null);

  // ---------------------------------------------------------------------------
  // Query state
  // ---------------------------------------------------------------------------

  const isFetching = changeRequestQuery.isFetching;

  const isLoading = changeRequestQuery.isLoading;

  const hasInitialError =
    changeRequestQuery.isError && !request;

  const hasBackgroundError =
    changeRequestQuery.isError && Boolean(request);

  const isActionPending =
    isApprovingChangeRequest ||
    isRejectingChangeRequest ||
    isCancellingChangeRequest;

  const isPendingRequest =
    request?.status ===
    AdminPlatformOwnershipChangeRequestStatus.PENDING;

  // ---------------------------------------------------------------------------
  // Refresh
  // ---------------------------------------------------------------------------

  const handleRefresh = async () => {
    if (isRefreshing || isFetching) {
      return;
    }

    setIsRefreshing(true);

    try {
      await changeRequestQuery.refetch();
    } finally {
      setIsRefreshing(false);
    }
  };

  // ---------------------------------------------------------------------------
  // Open action dialog
  // ---------------------------------------------------------------------------

  const handleOpenAction = (action: ChangeRequestAction) => {
    if (!action || !isPendingRequest || isActionPending) {
      return;
    }

    setActionError(null);
    setActionReason('');
    setActiveAction(action);
  };

  // ---------------------------------------------------------------------------
  // Close action dialog
  // ---------------------------------------------------------------------------

  const handleActionDialogChange = (open: boolean) => {
    if (open || isActionPending) {
      return;
    }

    setActiveAction(null);
    setActionReason('');
    setActionError(null);
  };

  // ---------------------------------------------------------------------------
  // Execute action
  // ---------------------------------------------------------------------------

  const handleConfirmAction = async () => {
    if (!publicId || !activeAction || !isPendingRequest) {
      return;
    }

    if (
      (activeAction === 'reject' || activeAction === 'cancel') &&
      !actionReason.trim()
    ) {
      setActionError(
        activeAction === 'reject'
          ? 'A rejection reason is required.'
          : 'A cancellation reason is required.',
      );

      return;
    }

    setActionError(null);

    try {
      switch (activeAction) {
        // ---------------------------------------------------------------------
        // Approve
        // ---------------------------------------------------------------------

        case 'approve':
          await approveChangeRequestMutation.mutateAsync({
            publicId,
          });
          break;

        // ---------------------------------------------------------------------
        // Reject
        // ---------------------------------------------------------------------

        case 'reject':
          await rejectChangeRequestMutation.mutateAsync({
            publicId,
            payload: {
              rejectionReason: actionReason.trim(),
            },
          });
          break;

        // ---------------------------------------------------------------------
        // Cancel
        // ---------------------------------------------------------------------

        case 'cancel':
          await cancelChangeRequestMutation.mutateAsync({
            publicId,
            payload: {
              cancellationReason: actionReason.trim(),
            },
          });
          break;

        default:
          return;
      }

      // The mutation hook invalidates the ownership query hierarchy.
      // Close the dialog after the mutation succeeds.

      setActiveAction(null);
      setActionReason('');
      setActionError(null);
    } catch (error) {
      setActionError(getErrorMessage(error));
    }
  };

  // ---------------------------------------------------------------------------
  // Dialog presentation
  // ---------------------------------------------------------------------------

  const dialogTitle =
    activeAction === 'approve'
      ? 'Approve ownership change request'
      : activeAction === 'reject'
        ? 'Reject ownership change request'
        : activeAction === 'cancel'
          ? 'Cancel ownership change request'
          : '';

  const dialogDescription =
    activeAction === 'approve'
      ? 'You are authorizing this request for a separate protected completion step. Approval does not transfer platform ownership.'
      : activeAction === 'reject'
        ? 'Provide a reason for rejecting this ownership change request. This decision will be recorded in the audit history.'
        : activeAction === 'cancel'
          ? 'Provide a reason for cancelling this ownership change request. This action will be recorded in the audit history.'
          : '';

  const dialogConfirmLabel =
    activeAction === 'approve'
      ? 'Approve request'
      : activeAction === 'reject'
        ? 'Reject request'
        : 'Cancel request';

  const dialogIsLoading =
    activeAction === 'approve'
      ? isApprovingChangeRequest
      : activeAction === 'reject'
        ? isRejectingChangeRequest
        : activeAction === 'cancel'
          ? isCancellingChangeRequest
          : false;

  // ---------------------------------------------------------------------------
  // Missing public ID
  // ---------------------------------------------------------------------------

  if (!publicId) {
    return (
      <AdminPlatformOwnershipErrorState
        title="Change request not identified"
        description="A valid change request identifier is required to display this record."
        secondaryAction={
          onBack
            ? {
                label: 'Back to change requests',
                onClick: onBack,
              }
            : undefined
        }
        className={className}
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Initial loading
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return (
      <AdminPlatformOwnershipLoadingState
        label="Loading change request details..."
        showDetails
        className={className}
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Initial error
  // ---------------------------------------------------------------------------

  if (hasInitialError) {
    return (
      <AdminPlatformOwnershipErrorState
        title="Unable to load change request"
        description="We could not retrieve this ownership change request. Please try again."
        retryAction={{
          label: 'Try again',
          onClick: handleRefresh,
        }}
        secondaryAction={
          onBack
            ? {
                label: 'Back to change requests',
                onClick: onBack,
              }
            : undefined
        }
        className={className}
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Missing record
  // ---------------------------------------------------------------------------

  if (!request) {
    return (
      <AdminPlatformOwnershipErrorState
        title="Change request not found"
        description="The requested ownership change record could not be found. It may have been removed or the identifier may be incorrect."
        retryAction={{
          label: 'Refresh',
          onClick: handleRefresh,
        }}
        secondaryAction={
          onBack
            ? {
                label: 'Back to change requests',
                onClick: onBack,
              }
            : undefined
        }
        className={className}
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div className={className}>
      {/* ------------------------------------------------------------------- */}
      {/* Page header                                                         */}
      {/* ------------------------------------------------------------------- */}

      <AdminPlatformOwnershipSectionHeader
        eyebrow="Platform ownership"
        title="Change request details"
        description="Review the ownership change request, its current status, and its recorded history."
        badgeLabel="Protected resource"
        badgeVariant="brand"
        actions={
          <div className="flex flex-wrap items-center gap-2">
            {onBack && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                leadingIcon={<ArrowLeft className="h-4 w-4" />}
                onClick={onBack}
              >
                Back
              </Button>
            )}

            <Button
              type="button"
              variant="outline"
              size="sm"
              leadingIcon={<RefreshCw className="h-4 w-4" />}
              loading={isRefreshing || isFetching}
              disabled={isRefreshing || isFetching}
              onClick={handleRefresh}
            >
              Refresh
            </Button>
          </div>
        }
      />

      {/* ------------------------------------------------------------------- */}
      {/* Background refresh error                                            */}
      {/* ------------------------------------------------------------------- */}

      {hasBackgroundError && (
        <div
          role="status"
          className="mb-6 flex flex-col gap-3 rounded-lg border border-[var(--warning)]/30 bg-[var(--warning-soft)] p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="text-sm font-medium text-[var(--foreground)]">
              Unable to refresh this change request.
            </p>

            <p className="mt-1 text-sm text-[var(--muted-foreground)]">
              The previously loaded information is still displayed.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={isRefreshing || isFetching}
          >
            Retry refresh
          </Button>
        </div>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* Change request actions                                              */}
      {/* ------------------------------------------------------------------- */}

      {isPendingRequest && (
        <section className="mb-6 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-[var(--foreground)]">
              Request actions
            </h3>

            <p className="mt-1 text-sm text-[var(--muted-foreground)]">
              Review and decide how this pending ownership change
              request should proceed.
            </p>
          </div>

          <AdminPlatformOwnershipChangeRequestActions
            request={request}
            onApprove={() => handleOpenAction('approve')}
            onReject={() => handleOpenAction('reject')}
            onCancel={() => handleOpenAction('cancel')}
            isApproving={isApprovingChangeRequest}
            isRejecting={isRejectingChangeRequest}
            isCancelling={isCancellingChangeRequest}
            disabled={isActionPending}
          />
        </section>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* Change request details                                              */}
      {/* ------------------------------------------------------------------- */}

      <section className="mb-6">
        <AdminPlatformOwnershipChangeRequestDetails
          request={request}
        />
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* Change request timeline                                             */}
      {/* ------------------------------------------------------------------- */}

      <section className="mb-6">
        <AdminPlatformOwnershipChangeRequestTimeline
          request={request}
        />
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* Ownership protection                                                */}
      {/* ------------------------------------------------------------------- */}

      <section className="mb-6 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 text-[var(--muted-foreground)]" />

          <div>
            <h3 className="text-sm font-semibold text-[var(--foreground)]">
              Ownership protection
            </h3>

            <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
              Ownership change requests are subject to protected
              approval procedures. Approving a request does not
              automatically change the designated platform owner.
              Ownership transfer completion and recovery remain
              separate protected operations.
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* Action confirmation dialog                                          */}
      {/* ------------------------------------------------------------------- */}

      <AdminPlatformOwnershipConfirmDialog
        open={Boolean(activeAction)}
        onOpenChange={handleActionDialogChange}
        title={dialogTitle}
        description={dialogDescription}
        confirmLabel={dialogConfirmLabel}
        cancelLabel="Go back"
        isLoading={dialogIsLoading}
        isDestructive={
          activeAction === 'reject' ||
          activeAction === 'cancel'
        }
        onConfirm={() => {
          void handleConfirmAction();
        }}
      >
        {/* Action error: visible for approval, rejection and cancellation. */}

        {actionError && (
          <p
            role="alert"
            className="mt-3 text-sm text-[var(--danger)]"
          >
            {actionError}
          </p>
        )}

        {/* Rejection and cancellation reasons. */}

        {(activeAction === 'reject' ||
          activeAction === 'cancel') && (
          <div className="mt-4">
            <label
              htmlFor="ownership-action-reason"
              className="mb-2 block text-sm font-medium text-[var(--foreground)]"
            >
              {activeAction === 'reject'
                ? 'Rejection reason'
                : 'Cancellation reason'}
            </label>

            <textarea
              id="ownership-action-reason"
              value={actionReason}
              onChange={(event) => {
                setActionReason(event.target.value);
                setActionError(null);
              }}
              placeholder={
                activeAction === 'reject'
                  ? 'Explain why this request is being rejected...'
                  : 'Explain why this request is being cancelled...'
              }
              rows={4}
              disabled={dialogIsLoading}
              className="w-full rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
        )}
      </AdminPlatformOwnershipConfirmDialog>
    </div>
  );
}

export default AdminPlatformOwnershipChangeRequestDetailsPage;
