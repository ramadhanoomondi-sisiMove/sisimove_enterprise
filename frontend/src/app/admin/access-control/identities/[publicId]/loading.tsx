
'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';

import {
  Button,
} from '@/components/ui';

import {
  useAdminIdentity,
} from '@/features/admin/access-control/identities/hooks/useAdminIdentity';

import {
  IdentityPageContainer,
  IdentityDetailHeader,
} from '@/components/admin/access-control/identities/layout';

import {
  IdentityDetailsLayout,
} from '@/components/admin/access-control/identities/details';

import {
  IdentityLoadingState,
} from '@/components/admin/access-control/identities/shared';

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

import {
  IdentityInlineAlert,
} from '@/components/admin/access-control/identities/feedback';

export default function AdminIdentityDetailsPage() {
  const params = useParams<{ publicId: string }>();
  const publicId = params.publicId;

  const [selectedAction, setSelectedAction] =
    useState<IdentityAction | null>(null);

  const {
    identity,
    isLoading,
    isError,
    error,
    refetch,
  } = useAdminIdentity(publicId);

  function handleIdentityAction(action: IdentityAction): void {
    setSelectedAction(action);
  }

  function handleDialogOpenChange(open: boolean): void {
    if (!open) {
      setSelectedAction(null);
    }
  }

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

  return (
    <IdentityPageContainer className="py-6">
      <div className="space-y-6">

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

        <IdentityDetailsLayout
          identity={identity}
        />

        <IdentityActivateDialog
          open={selectedAction === 'activate'}
          onOpenChange={handleDialogOpenChange}
          identityPublicId={identity.publicId}
          identityLabel={identity.email}
        />

        <IdentitySuspendDialog
          open={selectedAction === 'suspend'}
          onOpenChange={handleDialogOpenChange}
          identityPublicId={identity.publicId}
          identityLabel={identity.email}
        />

        <IdentityCloseDialog
          open={selectedAction === 'close'}
          onOpenChange={handleDialogOpenChange}
          identityPublicId={identity.publicId}
          identityLabel={identity.email}
        />

        <IdentityChangeEmailDialog
          open={selectedAction === 'change-email'}
          onOpenChange={handleDialogOpenChange}
          identityPublicId={identity.publicId}
          currentEmail={identity.email}
        />

        <IdentityChangePhoneNumberDialog
          open={selectedAction === 'change-phone-number'}
          onOpenChange={handleDialogOpenChange}
          identityPublicId={identity.publicId}
          currentPhoneNumber={identity.phoneNumber}
        />

        <IdentityAssignRoleDialog
          open={selectedAction === 'assign-role'}
          onOpenChange={handleDialogOpenChange}
          identityPublicId={identity.publicId}
        />

      </div>
    </IdentityPageContainer>
  );
}
