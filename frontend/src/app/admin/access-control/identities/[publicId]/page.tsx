
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Identity Details Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Retrieve an Identity by its public ID.
// - Display Identity details and lifecycle information.
// - Coordinate Identity management operations.
// - Display operation confirmation dialogs.
// - Reuse existing Identity hooks, details and operation components.
//
// Architecture:
// - useAdminIdentity owns detail retrieval.
// - IdentityDetailsLayout owns details presentation.
// - IdentityActionsMenu selects an operation.
// - Individual dialogs own mutation execution and feedback.
// - Backend endpoints own authorization and lifecycle decisions.
//
// Security:
// - The backend derives the authenticated actor Identity.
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
// UI
// -----------------------------------------------------------------------------

import {
  Button,
} from '@/components/ui';

// -----------------------------------------------------------------------------
// Hooks
// -----------------------------------------------------------------------------

import {
  useAdminIdentity,
} from '@/features/admin/access-control/identities/hooks/useAdminIdentity';

// -----------------------------------------------------------------------------
// Layout
// -----------------------------------------------------------------------------

import {
  IdentityPageContainer,
  IdentityDetailHeader,
} from '@/components/admin/access-control/identities/layout';

// -----------------------------------------------------------------------------
// Details
// -----------------------------------------------------------------------------

import {
  IdentityDetailsLayout,
} from '@/components/admin/access-control/identities/details';

// -----------------------------------------------------------------------------
// Shared
// -----------------------------------------------------------------------------

import {
  IdentityLoadingState,
} from '@/components/admin/access-control/identities/shared';

// -----------------------------------------------------------------------------
// Operations
// -----------------------------------------------------------------------------

import {
  IdentityActionsMenu,
  IdentityActivateDialog,
  IdentitySuspendDialog,
  IdentityCloseDialog,
  IdentityChangeEmailDialog,
  IdentityChangePhoneNumberDialog,
  IdentityAssignRoleDialog,
} from '@/components/admin/access-control/identities/operations';

import type {
  IdentityAction,
} from '@/components/admin/access-control/identities/operations';

// -----------------------------------------------------------------------------
// Feedback
// -----------------------------------------------------------------------------

import {
  IdentityInlineAlert,
} from '@/components/admin/access-control/identities/feedback';

// =============================================================================
// Page
// =============================================================================

export default function AdminIdentityDetailsPage() {
  const params = useParams<{ publicId: string }>();

  const publicId = params.publicId;

  // ---------------------------------------------------------------------------
  // Selected operation
  // ---------------------------------------------------------------------------

  const [selectedAction, setSelectedAction] =
    useState<IdentityAction | null>(null);

  // ---------------------------------------------------------------------------
  // Identity query
  // ---------------------------------------------------------------------------

  const {
    identity,
    isLoading,
    isError,
    error,
    refetch,
  } = useAdminIdentity(publicId);

  // ---------------------------------------------------------------------------
  // Operation selection
  // ---------------------------------------------------------------------------

  function handleIdentityAction(action: IdentityAction): void {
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
      <IdentityPageContainer className="py-6">
        <div className="space-y-6">
          <IdentityDetailHeader
            title="Identity Details"
            description="Loading identity information..."
          />

          <IdentityLoadingState />
        </div>
      </IdentityPageContainer>
    );
  }

  // ---------------------------------------------------------------------------
  // Query error
  // ---------------------------------------------------------------------------

  if (isError || !identity) {
    return (
      <IdentityPageContainer className="py-6">
        <div className="space-y-6">
          <IdentityDetailHeader
            title="Identity Details"
            description="Review identity information, contact details, lifecycle status and role assignments."
          />

          <IdentityInlineAlert
            variant="error"
            title="Unable to load identity"
          >
            <div className="space-y-3">
              <p>
                {error instanceof Error
                  ? error.message
                  : 'The identity could not be loaded. Please try again.'}
              </p>

              <Button
                size="sm"
                variant="outline"
                onClick={() => void refetch()}
              >
                Retry
              </Button>
            </div>
          </IdentityInlineAlert>
        </div>
      </IdentityPageContainer>
    );
  }

  // ---------------------------------------------------------------------------
  // Identity details
  // ---------------------------------------------------------------------------

  return (
    <IdentityPageContainer className="py-6">
      <div className="space-y-6">

        {/* Identity header and operations */}

        <IdentityDetailHeader
          title="Identity Details"
          description="Review identity information, registered contact details, lifecycle status, authorization and role assignment history."
          actions={
            <IdentityActionsMenu
              identity={identity}
              onAction={handleIdentityAction}
            />
          }
        />

        {/* Identity information */}

        <IdentityDetailsLayout
          identity={identity}
        />

        {/* Activate Identity */}

        <IdentityActivateDialog
          open={selectedAction === 'activate'}
          onOpenChange={handleDialogOpenChange}
          identityPublicId={identity.publicId}
          identityLabel={identity.email}
        />

        {/* Suspend Identity */}

        <IdentitySuspendDialog
          open={selectedAction === 'suspend'}
          onOpenChange={handleDialogOpenChange}
          identityPublicId={identity.publicId}
          identityLabel={identity.email}
        />

        {/* Close Identity */}

        <IdentityCloseDialog
          open={selectedAction === 'close'}
          onOpenChange={handleDialogOpenChange}
          identityPublicId={identity.publicId}
          identityLabel={identity.email}
        />

        {/* Change Email */}

        <IdentityChangeEmailDialog
          open={selectedAction === 'change-email'}
          onOpenChange={handleDialogOpenChange}
          identityPublicId={identity.publicId}
          currentEmail={identity.email}
        />

        {/* Change Phone Number */}

        <IdentityChangePhoneNumberDialog
          open={selectedAction === 'change-phone-number'}
          onOpenChange={handleDialogOpenChange}
          identityPublicId={identity.publicId}
          currentPhoneNumber={identity.phoneNumber}
        />

        {/* Assign Role */}

        <IdentityAssignRoleDialog
          open={selectedAction === 'assign-role'}
          onOpenChange={handleDialogOpenChange}
          identityPublicId={identity.publicId}
        />

      </div>
    </IdentityPageContainer>
  );
}
