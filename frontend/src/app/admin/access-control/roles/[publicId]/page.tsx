'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Role Details Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Retrieve a Role by its public ID.
// - Display role definition, lifecycle and assignment eligibility.
// - Coordinate role activation and deactivation.
// - Display operation confirmation dialogs.
// - Reuse existing Role hooks, details and operation components.
//
// Architecture:
// - useAdminRole owns detail retrieval.
// - RoleDetailsLayout owns details presentation.
// - RoleActionsMenu selects a lifecycle operation.
// - Individual dialogs own mutation execution and feedback.
//
// Security:
// - The backend owns role authorization and lifecycle decisions.
// - Public IDs are references, not authorization credentials.
// - The frontend does not perform permission checks.
//
// -----------------------------------------------------------------------------

import {
  useState,
} from 'react';

import {
  useParams,
} from 'next/navigation';

// -----------------------------------------------------------------------------
// Details
// -----------------------------------------------------------------------------

import {
  RoleDetailsLayout,
} from '@/components/admin/access-control/roles/details';

// -----------------------------------------------------------------------------
// Shared
// -----------------------------------------------------------------------------

import {
  RoleLoadingState,
} from '@/components/admin/access-control/roles/shared';

// -----------------------------------------------------------------------------
// Operations
// -----------------------------------------------------------------------------

import {
  RoleActionsMenu,
  RoleActivateDialog,
  RoleDeactivateDialog,
} from '@/components/admin/access-control/roles/operations';

// -----------------------------------------------------------------------------
// Feedback
// -----------------------------------------------------------------------------

import {
  RoleInlineAlert,
} from '@/components/admin/access-control/roles/feedback';

// -----------------------------------------------------------------------------
// Hooks
// -----------------------------------------------------------------------------

import {
  useAdminRole,
} from '@/features/admin/access-control/roles/hooks';

// =============================================================================
// Types
// =============================================================================

type RoleAction = 'activate' | 'deactivate';

// =============================================================================
// Page
// =============================================================================

export default function AdminRoleDetailsPage() {
  const params = useParams<{
    publicId: string;
  }>();

  const publicId = params.publicId;

  // ---------------------------------------------------------------------------
  // Selected Operation
  // ---------------------------------------------------------------------------

  const [selectedAction, setSelectedAction] =
    useState<RoleAction | null>(null);

  // ---------------------------------------------------------------------------
  // Role Query
  // ---------------------------------------------------------------------------

  const {
    role,
    isLoading,
    isError,
    error,
    refetch,
  } = useAdminRole(publicId);

  // ---------------------------------------------------------------------------
  // Operation Selection
  // ---------------------------------------------------------------------------

  function handleRoleAction(action: RoleAction): void {
    setSelectedAction(action);
  }

  function handleDialogOpenChange(open: boolean): void {
    if (!open) {
      setSelectedAction(null);
    }
  }

  // ---------------------------------------------------------------------------
  // Loading
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return (
      <div className="py-6">
        <div className="mx-auto w-full max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="space-y-2">
            <div className="h-3 w-28 animate-pulse rounded bg-[var(--background-muted)]" />

            <div className="h-7 w-64 max-w-full animate-pulse rounded bg-[var(--background-muted)]" />

            <div className="h-4 w-80 max-w-full animate-pulse rounded bg-[var(--background-muted)]" />
          </div>

          <RoleLoadingState rows={5} />
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Query Error / Not Found
  // ---------------------------------------------------------------------------

  if (isError || !role) {
    return (
      <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <div className="space-y-2">
          <h1 className="text-xl font-semibold text-[var(--foreground)]">
            Role Details
          </h1>

          <p className="text-sm text-[var(--foreground-muted)]">
            Review role definition, lifecycle status and assignment eligibility.
          </p>
        </div>

        <RoleInlineAlert
          variant="error"
          title={isError ? 'Unable to load role' : 'Role not found'}
          message={
            error instanceof Error
              ? error.message
              : 'The requested role could not be loaded. It may not exist or may no longer be available.'
          }
        />

        <button
          type="button"
          onClick={() => void refetch()}
          className="inline-flex items-center rounded-[var(--radius-md)] border border-[var(--border)] px-3 py-2 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--background-subtle)]"
        >
          Retry
        </button>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Role Details
  // ---------------------------------------------------------------------------

  return (
    <>
      <RoleDetailsLayout
        role={role}
        actions={
          <RoleActionsMenu
            role={role}
            onActivate={() => handleRoleAction('activate')}
            onDeactivate={() => handleRoleAction('deactivate')}
          />
        }
      />

      {/* ----------------------------------------------------------------- */}
      {/* Activate Role                                                     */}
      {/* ----------------------------------------------------------------- */}

      <RoleActivateDialog
        open={selectedAction === 'activate'}
        role={role}
        onOpenChange={handleDialogOpenChange}
      />

      {/* ----------------------------------------------------------------- */}
      {/* Deactivate Role                                                   */}
      {/* ----------------------------------------------------------------- */}

      <RoleDeactivateDialog
        open={selectedAction === 'deactivate'}
        role={role}
        onOpenChange={handleDialogOpenChange}
      />
    </>
  );
}