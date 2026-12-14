
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Platform Ownership Change Requests Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Retrieve platform ownership change requests.
// - Display the change-request directory.
// - Create new ownership change requests.
// - Support local search and filtering.
// - Filter requests by status and creation date.
// - Navigate to individual change-request details.
// - Support manual refresh.
// - Preserve existing records during background refresh failures.
//
// Security boundaries:
// - The backend derives the requesting identity from the authenticated session.
// - The page does not establish or directly replace platform ownership.
// - Approval does not complete an ownership transfer.
// - Transfer completion remains a separate protected workflow.
// - Authorization is enforced by the backend.
//
// -----------------------------------------------------------------------------

import { useState } from 'react';

import { Plus, RefreshCw } from 'lucide-react';

import { Button } from '@/components/ui';

import {
  AdminPlatformOwnershipChangeRequestStatus,
} from '@/features/admin/platform-ownership/models/enums';

import type {
  AdminPlatformOwnershipChangeRequestModel,
} from '@/features/admin/platform-ownership/models';

import {
  useAdminPlatformOwnershipChangeRequests,
  useAdminPlatformOwnershipChangeRequestMutations,
} from '@/features/admin/platform-ownership/hooks';

import {
  AdminPlatformOwnershipChangeRequestFilters,
  AdminPlatformOwnershipChangeRequestHeader,
  AdminPlatformOwnershipChangeRequestTable,
} from '@/features/admin/platform-ownership/components/change-requests';

import {
  AdminPlatformOwnershipConfirmDialog,
  AdminPlatformOwnershipErrorState,
  AdminPlatformOwnershipLoadingState,
} from '@/features/admin/platform-ownership/components/shared';

// =============================================================================
// Types
// =============================================================================

type ChangeRequestStatusFilter =
  | AdminPlatformOwnershipChangeRequestStatus
  | 'ALL';

export interface AdminPlatformOwnershipChangeRequestsPageProps {
  /**
   * Navigate to a specific change request.
   */
  onSelectChangeRequest?: (publicId: string) => void;

  /**
   * Additional root element classes.
   */
  className?: string;
}

// =============================================================================
// Constants
// =============================================================================

const ALL_STATUSES: ChangeRequestStatusFilter = 'ALL';

// =============================================================================
// Helpers
// =============================================================================

/**
 * Sort change requests by creation date, newest first.
 */
function sortByNewest(
  requests: AdminPlatformOwnershipChangeRequestModel[],
): AdminPlatformOwnershipChangeRequestModel[] {
  return [...requests].sort(
    (first, second) =>
      new Date(second.createdAt).getTime() -
      new Date(first.createdAt).getTime(),
  );
}

/**
 * Check whether a request matches the search query.
 */
function matchesSearch(
  request: AdminPlatformOwnershipChangeRequestModel,
  search: string,
): boolean {
  const query = search.trim().toLowerCase();

  if (!query) {
    return true;
  }

  const searchableValues = [
    request.publicId,
    request.currentOwnerIdentityPublicId,
    request.proposedOwnerIdentityPublicId,
    request.requestedByIdentityPublicId,
    request.reason,
    request.status,
    request.reviewedByIdentityPublicId,
    request.rejectionReason,
  ];

  return searchableValues.some(
    (value) =>
      typeof value === 'string' &&
      value.toLowerCase().includes(query),
  );
}

/**
 * Check whether a request falls within the selected creation-date range.
 */
function matchesDateRange(
  request: AdminPlatformOwnershipChangeRequestModel,
  fromDate: string,
  toDate: string,
): boolean {
  const createdDate = request.createdAt.slice(0, 10);

  if (fromDate && createdDate < fromDate) {
    return false;
  }

  if (toDate && createdDate > toDate) {
    return false;
  }

  return true;
}

/**
 * Extract a readable error message.
 */
function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return 'The ownership change request could not be created. Please try again.';
}

// =============================================================================
// Page
// =============================================================================

export function AdminPlatformOwnershipChangeRequestsPage({
  onSelectChangeRequest,
  className,
}: AdminPlatformOwnershipChangeRequestsPageProps) {
  // ---------------------------------------------------------------------------
  // Queries
  // ---------------------------------------------------------------------------

  const changeRequestsQuery =
    useAdminPlatformOwnershipChangeRequests();

  const requests = changeRequestsQuery.data ?? [];

  // ---------------------------------------------------------------------------
  // Mutations
  // ---------------------------------------------------------------------------

  const {
    requestOwnershipChangeMutation,
    isRequestingOwnershipChange,
  } = useAdminPlatformOwnershipChangeRequestMutations();

  // ---------------------------------------------------------------------------
  // Filter state
  // ---------------------------------------------------------------------------

  const [search, setSearch] = useState('');

  const [status, setStatus] =
    useState<ChangeRequestStatusFilter>(ALL_STATUSES);

  const [fromDate, setFromDate] = useState('');

  const [toDate, setToDate] = useState('');

  // ---------------------------------------------------------------------------
  // Create request state
  // ---------------------------------------------------------------------------

  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const [proposedOwnerIdentityPublicId, setProposedOwnerIdentityPublicId] =
    useState('');

  const [requestReason, setRequestReason] = useState('');

  const [expiresAt, setExpiresAt] = useState('');

  const [createRequestError, setCreateRequestError] =
    useState<string | null>(null);

  // ---------------------------------------------------------------------------
  // Query state
  // ---------------------------------------------------------------------------

  const isLoading = changeRequestsQuery.isLoading;

  const isFetching = changeRequestsQuery.isFetching;

  const hasInitialError =
    changeRequestsQuery.isError && !changeRequestsQuery.data;

  const hasBackgroundError =
    changeRequestsQuery.isError && Boolean(changeRequestsQuery.data);

  // ---------------------------------------------------------------------------
  // Local filtering
  // ---------------------------------------------------------------------------

  const filteredRequests = sortByNewest(requests).filter((request) => {
    const matchesSelectedStatus =
      status === ALL_STATUSES || request.status === status;

    return (
      matchesSelectedStatus &&
      matchesSearch(request, search) &&
      matchesDateRange(request, fromDate, toDate)
    );
  });

  // ---------------------------------------------------------------------------
  // Filter reset
  // ---------------------------------------------------------------------------

  const handleResetFilters = () => {
    setSearch('');
    setStatus(ALL_STATUSES);
    setFromDate('');
    setToDate('');
  };

  // ---------------------------------------------------------------------------
  // Refresh
  // ---------------------------------------------------------------------------

  const handleRefresh = async () => {
    await changeRequestsQuery.refetch();
  };

  // ---------------------------------------------------------------------------
  // Selection
  // ---------------------------------------------------------------------------

  const handleSelectRequest = (
    request: AdminPlatformOwnershipChangeRequestModel,
  ) => {
    onSelectChangeRequest?.(request.publicId);
  };

  // ---------------------------------------------------------------------------
  // Open create dialog
  // ---------------------------------------------------------------------------

  const handleOpenCreateDialog = () => {
    setCreateRequestError(null);
    setIsCreateDialogOpen(true);
  };

  // ---------------------------------------------------------------------------
  // Reset create form
  // ---------------------------------------------------------------------------

  const handleResetCreateForm = () => {
    setProposedOwnerIdentityPublicId('');
    setRequestReason('');
    setExpiresAt('');
    setCreateRequestError(null);
  };

  // ---------------------------------------------------------------------------
  // Create dialog visibility
  // ---------------------------------------------------------------------------

  const handleCreateDialogChange = (open: boolean) => {
    if (open) {
      setIsCreateDialogOpen(true);
      return;
    }

    if (isRequestingOwnershipChange) {
      return;
    }

    setIsCreateDialogOpen(false);
    handleResetCreateForm();
  };

  // ---------------------------------------------------------------------------
  // Create ownership change request
  // ---------------------------------------------------------------------------

  const handleCreateRequest = async () => {
    const proposedIdentity = proposedOwnerIdentityPublicId.trim();

    const reason = requestReason.trim();

    if (!proposedIdentity) {
      setCreateRequestError(
        'The proposed owner identity public ID is required.',
      );
      return;
    }

    if (!reason) {
      setCreateRequestError(
        'A reason for the ownership change request is required.',
      );
      return;
    }

    let expiryDate: string | undefined;

    if (expiresAt) {
      const parsedExpiry = new Date(expiresAt);

      if (Number.isNaN(parsedExpiry.getTime())) {
        setCreateRequestError('Please provide a valid expiry date.');
        return;
      }

      expiryDate = parsedExpiry.toISOString();
    }

    setCreateRequestError(null);

    try {
      await requestOwnershipChangeMutation.mutateAsync({
        payload: {
          proposedOwnerIdentityPublicId: proposedIdentity,
          reason,
          ...(expiryDate ? { expiresAt: expiryDate } : {}),
        },
      });

      // The mutation hook invalidates ownership queries on success.
      setIsCreateDialogOpen(false);
      handleResetCreateForm();
    } catch (error) {
      setCreateRequestError(getErrorMessage(error));
    }
  };

  // ---------------------------------------------------------------------------
  // Initial loading
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return (
      <AdminPlatformOwnershipLoadingState
        label="Loading ownership change requests..."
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
        title="Unable to load change requests"
        description="We could not retrieve the platform ownership change requests. Please try again."
        retryAction={{
          label: 'Try again',
          onClick: handleRefresh,
        }}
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
      {/* Header                                                              */}
      {/* ------------------------------------------------------------------- */}

      <AdminPlatformOwnershipChangeRequestHeader
        totalRequests={requests.length}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="primary"
              size="sm"
              leadingIcon={<Plus className="h-4 w-4" />}
              onClick={handleOpenCreateDialog}
            >
              New change request
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              loading={isFetching}
              disabled={isFetching}
              leadingIcon={<RefreshCw className="h-4 w-4" />}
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
              Unable to refresh change requests.
            </p>

            <p className="mt-1 text-sm text-[var(--muted-foreground)]">
              Previously loaded records are still displayed.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={isFetching}
            loading={isFetching}
          >
            Retry refresh
          </Button>
        </div>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* Filters                                                             */}
      {/* ------------------------------------------------------------------- */}

      <section className="mb-6">
        <AdminPlatformOwnershipChangeRequestFilters
          search={search}
          status={status}
          fromDate={fromDate}
          toDate={toDate}
          onSearchChange={setSearch}
          onStatusChange={setStatus}
          onFromDateChange={setFromDate}
          onToDateChange={setToDate}
          onReset={handleResetFilters}
        />
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* Results summary                                                     */}
      {/* ------------------------------------------------------------------- */}

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-[var(--muted-foreground)]">
          Showing{' '}
          <span className="font-medium text-[var(--foreground)]">
            {filteredRequests.length}
          </span>{' '}
          of{' '}
          <span className="font-medium text-[var(--foreground)]">
            {requests.length}
          </span>{' '}
          change requests
        </p>

        {(search || status !== ALL_STATUSES || fromDate || toDate) && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleResetFilters}
          >
            Clear filters
          </Button>
        )}
      </div>

      {/* ------------------------------------------------------------------- */}
      {/* Change request table                                                */}
      {/* ------------------------------------------------------------------- */}

      <AdminPlatformOwnershipChangeRequestTable
        requests={filteredRequests}
        onSelectRequest={handleSelectRequest}
      />

      {/* ------------------------------------------------------------------- */}
      {/* Create ownership change request dialog                              */}
      {/* ------------------------------------------------------------------- */}

      <AdminPlatformOwnershipConfirmDialog
        open={isCreateDialogOpen}
        onOpenChange={handleCreateDialogChange}
        title="Create ownership change request"
        description="Submit a request proposing a new platform owner identity. Submission does not automatically transfer ownership."
        confirmLabel="Submit request"
        cancelLabel="Close"
        isLoading={isRequestingOwnershipChange}
        onConfirm={() => {
          void handleCreateRequest();
        }}
      >
        <div className="mt-4 space-y-4">
          {/* Proposed owner identity */}

          <div>
            <label
              htmlFor="proposed-owner-identity"
              className="mb-2 block text-sm font-medium text-[var(--foreground)]"
            >
              Proposed owner identity public ID
              <span className="ml-1 text-[var(--danger)]">*</span>
            </label>

            <input
              id="proposed-owner-identity"
              type="text"
              value={proposedOwnerIdentityPublicId}
              onChange={(event) => {
                setProposedOwnerIdentityPublicId(event.target.value);
                setCreateRequestError(null);
              }}
              placeholder="Enter the proposed owner's identity public ID"
              disabled={isRequestingOwnershipChange}
              required
              autoComplete="off"
              className="w-full rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>

          {/* Request reason */}

          <div>
            <label
              htmlFor="ownership-request-reason"
              className="mb-2 block text-sm font-medium text-[var(--foreground)]"
            >
              Reason for ownership change
              <span className="ml-1 text-[var(--danger)]">*</span>
            </label>

            <textarea
              id="ownership-request-reason"
              value={requestReason}
              onChange={(event) => {
                setRequestReason(event.target.value);
                setCreateRequestError(null);
              }}
              placeholder="Explain why this ownership change is being requested..."
              rows={4}
              disabled={isRequestingOwnershipChange}
              required
              className="w-full rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>

          {/* Optional expiry date */}

          <div>
            <label
              htmlFor="ownership-request-expiry"
              className="mb-2 block text-sm font-medium text-[var(--foreground)]"
            >
              Request expiry date
              <span className="ml-2 text-xs font-normal text-[var(--muted-foreground)]">
                Optional
              </span>
            </label>

            <input
              id="ownership-request-expiry"
              type="datetime-local"
              value={expiresAt}
              onChange={(event) => {
                setExpiresAt(event.target.value);
                setCreateRequestError(null);
              }}
              disabled={isRequestingOwnershipChange}
              className="w-full rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20 disabled:cursor-not-allowed disabled:opacity-60"
            />

            <p className="mt-1 text-xs text-[var(--muted-foreground)]">
              Leave empty if the request should not have a custom expiry date.
            </p>
          </div>

          {/* Security notice */}

          <div className="rounded-md border border-[var(--border)] bg-[var(--card)] p-3">
            <p className="text-sm leading-6 text-[var(--muted-foreground)]">
              The request will be submitted under your authenticated
              identity. It will begin in PENDING status and must go
              through the protected review process.
            </p>
          </div>

          {/* Submission error */}

          {createRequestError && (
            <p
              role="alert"
              className="text-sm text-[var(--danger)]"
            >
              {createRequestError}
            </p>
          )}
        </div>
      </AdminPlatformOwnershipConfirmDialog>
    </div>
  );
}

export default AdminPlatformOwnershipChangeRequestsPage;
