
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Permission Details Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Retrieve a Permission by its public ID.
// - Display permission definition and lifecycle information.
// - Coordinate permission activation and deactivation.
// - Display operation confirmation dialogs.
// - Reuse existing Permission hooks, details and operation components.
//
// Architecture:
// - useAdminPermission owns detail retrieval.
// - PermissionDetailsLayout owns details presentation.
// - PermissionActionsMenu selects an operation.
// - Individual dialogs own mutation execution and feedback.
//
// Security:
// - The backend owns permission authorization and lifecycle decisions.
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
// Layout
// -----------------------------------------------------------------------------

import {
  PermissionPageContainer,
  PermissionDetailHeader,
} from '@/components/admin/access-control/permissions/layout';

// -----------------------------------------------------------------------------
// Details
// -----------------------------------------------------------------------------

import {
  PermissionDetailsLayout,
} from '@/components/admin/access-control/permissions/details';

// -----------------------------------------------------------------------------
// Shared
// -----------------------------------------------------------------------------

import {
  PermissionLoadingState,
} from '@/components/admin/access-control/permissions/shared';

// -----------------------------------------------------------------------------
// Operations
// -----------------------------------------------------------------------------

import {
  PermissionActionsMenu,
  PermissionActivateDialog,
  PermissionDeactivateDialog,
} from '@/components/admin/access-control/permissions/operations';

// -----------------------------------------------------------------------------
// Feedback
// -----------------------------------------------------------------------------

import {
  PermissionInlineAlert,
} from '@/components/admin/access-control/permissions/feedback';

// -----------------------------------------------------------------------------
// Hooks
// -----------------------------------------------------------------------------

import {
  useAdminPermission,
} from '@/features/admin/access-control/permissions/hooks/useAdminPermission';

// =============================================================================
// Types
// =============================================================================

type PermissionAction = 'activate' | 'deactivate';

// =============================================================================
// Page
// =============================================================================

export default function AdminPermissionDetailsPage() {
  const params = useParams<{
    publicId: string;
  }>();

  const publicId = params.publicId;

  // ---------------------------------------------------------------------------
  // Selected operation
  // ---------------------------------------------------------------------------

  const [selectedAction, setSelectedAction] =
    useState<PermissionAction | null>(null);

  // ---------------------------------------------------------------------------
  // Permission query
  // ---------------------------------------------------------------------------

  const {
    permission,
    isLoading,
    isError,
    error,
    refetch,
  } = useAdminPermission(publicId);

  // ---------------------------------------------------------------------------
  // Operation selection
  // ---------------------------------------------------------------------------

  function handlePermissionAction(
    action: PermissionAction,
  ): void {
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
      <PermissionPageContainer className="py-6">
        <div className="space-y-6">
          <PermissionDetailHeader
            name="Permission Details"
            publicId={publicId}
            isActive={false}
            description="Loading permission information..."
          />

          <PermissionLoadingState />
        </div>
      </PermissionPageContainer>
    );
  }


  // ---------------------------------------------------------------------------
  // Query error / Not found
  // ---------------------------------------------------------------------------

  if (isError || !permission) {
    return (
      <PermissionPageContainer className="py-6">
        <div className="space-y-6">
          <PermissionDetailHeader
            name="Permission Details"
            publicId={publicId}
            isActive={false}
            description="Review permission definition, lifecycle status and assignment eligibility."
          />

          <PermissionInlineAlert
            variant="error"
            title="Unable to load permission"
            message={
              error instanceof Error
                ? error.message
                : 'The permission could not be loaded. Please try again.'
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
      </PermissionPageContainer>
    );
  }

  // ---------------------------------------------------------------------------
  // Permission details
  // ---------------------------------------------------------------------------

  return (
    <PermissionPageContainer className="py-6">
      <div className="space-y-6">

        {/* Permission header and operations */}

        <PermissionDetailHeader
          name={permission.name}
          publicId={permission.publicId}
          isActive={permission.isActive}
          description={
            permission.description ??
            'Review permission definition, lifecycle status and assignment eligibility.'
          }
          actions={
            <PermissionActionsMenu
              isActive={permission.isActive}
              onActivate={() =>
                handlePermissionAction('activate')
              }
              onDeactivate={() =>
                handlePermissionAction('deactivate')
              }
            />
          }
        />

        {/* Permission information */}

        <PermissionDetailsLayout
          permission={permission}
        />

        {/* Activate Permission */}

        <PermissionActivateDialog
          open={selectedAction === 'activate'}
          permissionPublicId={permission.publicId}
          permissionName={permission.name}
          onClose={() => handleDialogOpenChange(false)}
        />

        {/* Deactivate Permission */}

        <PermissionDeactivateDialog
          open={selectedAction === 'deactivate'}
          permissionPublicId={permission.publicId}
          permissionName={permission.name}
          onClose={() => handleDialogOpenChange(false)}
        />

      </div>
    </PermissionPageContainer>
  );
}
