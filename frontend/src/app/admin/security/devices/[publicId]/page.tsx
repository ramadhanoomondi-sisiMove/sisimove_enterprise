
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Device Details Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Retrieve a Device by its public ID.
// - Display Device details and lifecycle information.
// - Support Device trust and revocation.
// - Display Device operation feedback.
// - Reuse existing Device operation components and hooks.
//
// Architecture:
// - useAdminDevice owns detail retrieval.
// - useAdminDeviceOperations owns lifecycle mutations.
// - DeviceDetailsLayout owns details presentation.
// - DeviceActionsMenu owns action confirmation and operation feedback.
// - Backend permissions and lifecycle rules remain authoritative.
//
// Important:
// - The backend derives the authenticated Identity.
// - Device public IDs are references, not authorization credentials.
// - Device fingerprints are not exposed in DeviceResponse.
// - The backend generates its own operation ID.
// - No frontend command ID is generated.
//
// -----------------------------------------------------------------------------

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
  useAdminDevice,
} from '@/features/admin/security/devices/hooks/useAdminDevice';

import {
  useAdminDeviceOperations,
} from '@/features/admin/security/devices/hooks/useAdminDeviceOperations';

// -----------------------------------------------------------------------------
// Layout
// -----------------------------------------------------------------------------

import {
  DevicePageContainer,
  DeviceDetailHeader,
} from '@/components/admin/security/devices/layout';

// -----------------------------------------------------------------------------
// Details
// -----------------------------------------------------------------------------

import {
  DeviceDetailsLayout,
} from '@/components/admin/security/devices/details';

// -----------------------------------------------------------------------------
// Shared
// -----------------------------------------------------------------------------

import {
  DeviceLoadingState,
} from '@/components/admin/security/devices/shared';

// -----------------------------------------------------------------------------
// Operations
// -----------------------------------------------------------------------------

import {
  DeviceActionsMenu,
} from '@/components/admin/security/devices/operations';

// -----------------------------------------------------------------------------
// Feedback
// -----------------------------------------------------------------------------

import {
  DeviceInlineAlert,
} from '@/components/admin/security/devices/feedback';

// =============================================================================
// Helpers
// =============================================================================

function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }

  return 'The device operation could not be completed. Please try again.';
}

// =============================================================================
// Page
// =============================================================================

export default function AdminDeviceDetailsPage() {
  const params = useParams<{ publicId: string }>();

  const publicId = params.publicId;

  // ---------------------------------------------------------------------------
  // Device query
  // ---------------------------------------------------------------------------

  const {
    device,
    isLoading,
    isError,
    error,
    refetch,
  } = useAdminDevice(publicId);

  // ---------------------------------------------------------------------------
  // Device operations
  // ---------------------------------------------------------------------------

  const {
    trustDeviceAsync,
    revokeDeviceAsync,
    isTrustingDevice,
    isRevokingDevice,
  } = useAdminDeviceOperations();

  const isOperationPending =
    isTrustingDevice || isRevokingDevice;

  // ---------------------------------------------------------------------------
  // Trust device
  // ---------------------------------------------------------------------------

  const handleTrustDevice = async (): Promise<void> => {
    if (!device || isOperationPending) {
      return;
    }

    await trustDeviceAsync({
      devicePublicId: device.publicId,
      payload: {
        trustedAt: new Date().toISOString(),
      },
    });
  };

  // ---------------------------------------------------------------------------
  // Revoke device
  // ---------------------------------------------------------------------------

  const handleRevokeDevice = async (): Promise<void> => {
    if (!device || isOperationPending) {
      return;
    }

    await revokeDeviceAsync({
      devicePublicId: device.publicId,
      payload: {
        revokedAt: new Date().toISOString(),
      },
    });
  };

  // ---------------------------------------------------------------------------
  // Loading
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return (
      <DevicePageContainer className="py-6">
        <div className="space-y-6">
          <DeviceDetailHeader
            title="Device Details"
            description="Loading device information..."
          />

          <DeviceLoadingState />
        </div>
      </DevicePageContainer>
    );
  }

  // ---------------------------------------------------------------------------
  // Query error
  // ---------------------------------------------------------------------------

  if (isError || !device) {
    return (
      <DevicePageContainer className="py-6">
        <div className="space-y-6">
          <DeviceDetailHeader
            title="Device Details"
            description="Review the details, trust classification and lifecycle information of a registered device."
          />

          <DeviceInlineAlert
            variant="danger"
            title="Unable to load device"
          >
            <div className="space-y-3">
              <p>
                {getErrorMessage(error)}
              </p>

              <Button
                size="sm"
                variant="outline"
                onClick={() => void refetch()}
              >
                Retry
              </Button>
            </div>
          </DeviceInlineAlert>
        </div>
      </DevicePageContainer>
    );
  }

  // ---------------------------------------------------------------------------
  // Device details
  // ---------------------------------------------------------------------------

  return (
    <DevicePageContainer className="py-6">
      <div className="space-y-6">
        {/* Device header and operations */}
        <DeviceDetailHeader
          title="Device Details"
          description="Review device identity, metadata, platform, trust classification, activity and lifecycle information."
          actions={
            <DeviceActionsMenu
              device={device}
              onTrust={handleTrustDevice}
              onRevoke={handleRevokeDevice}
              disabled={isOperationPending}
            />
          }
        />

        {/* Device information */}
        <DeviceDetailsLayout
          device={device}
        />
      </div>
    </DevicePageContainer>
  );
}
