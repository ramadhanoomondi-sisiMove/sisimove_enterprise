
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Role Permission Details Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Retrieve a role permission assignment by its public ID.
// - Display assignment, role and permission references.
// - Coordinate the revoke operation.
// - Display the revoke confirmation dialog.
// - Reuse existing Role Permission hooks, details and operation components.
//
// Architecture:
// - useAdminRolePermission owns detail retrieval.
// - RolePermissionDetailsLayout owns details presentation.
// - RolePermissionActionsMenu selects the revoke operation.
// - RolePermissionRevokeDialog owns mutation execution and feedback.
//
// Security:
// - The backend owns role permission authorization and revocation decisions.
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
  RolePermissionDetailsLayout,
} from '@/components/admin/access-control/role-permissions/details';

// -----------------------------------------------------------------------------
// Shared
// -----------------------------------------------------------------------------

import {
  RolePermissionLoadingState,
} from '@/components/admin/access-control/role-permissions/shared';

// -----------------------------------------------------------------------------
// Operations
// -----------------------------------------------------------------------------

import {
  RolePermissionActionsMenu,
  RolePermissionRevokeDialog,
} from '@/components/admin/access-control/role-permissions/operations';

// -----------------------------------------------------------------------------
// Feedback
// -----------------------------------------------------------------------------

import {
  RolePermissionInlineAlert,
} from '@/components/admin/access-control/role-permissions/feedback';

// -----------------------------------------------------------------------------
// Hooks
// -----------------------------------------------------------------------------

import {
  useAdminRolePermission,
} from '@/features/admin/access-control/role-permissions/hooks';

// =============================================================================
// Page
// =============================================================================

export default function AdminRolePermissionDetailsPage() {
  const params = useParams<{
    publicId: string;
  }>();

  const publicId = params.publicId;

  // ---------------------------------------------------------------------------
  // Selected Operation
  // ---------------------------------------------------------------------------

  const [isRevokeDialogOpen, setIsRevokeDialogOpen] =
    useState(false);

  // ---------------------------------------------------------------------------
  // Role Permission Query
  // ---------------------------------------------------------------------------

  const {
    rolePermission,
    isLoading,
    isError,
    error,
    refetch,
  } = useAdminRolePermission(publicId);

  // ---------------------------------------------------------------------------
  // Operation Selection
  // ---------------------------------------------------------------------------

  function handleDialogOpenChange(open: boolean): void {
    setIsRevokeDialogOpen(open);
  }

  // ---------------------------------------------------------------------------
  // Loading
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return (
      <div className="py-6">
        <div className="mx-auto w-full max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="space-y-2">
            <div className="h-3 w-36 animate-pulse rounded bg-[var(--background-muted)]" />

            <div className="h-7 w-64 max-w-full animate-pulse rounded bg-[var(--background-muted)]" />

            <div className="h-4 w-80 max-w-full animate-pulse rounded bg-[var(--background-muted)]" />
          </div>

          <RolePermissionLoadingState />
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Query Error / Not Found
  // ---------------------------------------------------------------------------

  if (isError || !rolePermission) {
    return (
      <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <div className="space-y-2">
          <h1 className="text-xl font-semibold text-[var(--foreground)]">
            Role Permission Details
          </h1>

          <p className="text-sm text-[var(--foreground-muted)]">
            Review the role-to-permission assignment and its references.
          </p>
        </div>

        <RolePermissionInlineAlert
          variant="error"
          title={
            isError
              ? 'Unable to load role permission'
              : 'Role permission not found'
          }
        >
          {error instanceof Error
            ? error.message
            : 'The requested role permission assignment could not be loaded. It may not exist or may no longer be available.'}
        </RolePermissionInlineAlert>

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
  // Role Permission Details
  // ---------------------------------------------------------------------------

  return (
    <>
      <RolePermissionDetailsLayout
        rolePermission={rolePermission}
        actions={
          <RolePermissionActionsMenu
            onRevoke={() => setIsRevokeDialogOpen(true)}
          />
        }
      />

      {/* ----------------------------------------------------------------- */}
      {/* Revoke Role Permission                                            */}
      {/* ----------------------------------------------------------------- */}

      <RolePermissionRevokeDialog
        open={isRevokeDialogOpen}
        rolePermissionPublicId={rolePermission.publicId}
        onOpenChange={handleDialogOpenChange}
      />
    </>
  );
}
