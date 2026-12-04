
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Device Details Error Boundary
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Catch unexpected errors in the Device details route.
// - Present a recoverable error state.
// - Allow the user to retry the route using Next.js reset().
//
// Architecture:
// - Next.js owns route-level error recovery.
// - DeviceInlineAlert owns error presentation.
// - No API requests or Device lifecycle operations are performed here.
//
// -----------------------------------------------------------------------------

import {
  Button,
} from '@/components/ui';

import {
  DevicePageContainer,
  DeviceDetailHeader,
} from '@/components/admin/security/devices/layout';

import {
  DeviceInlineAlert,
} from '@/components/admin/security/devices/feedback';

// =============================================================================
// Types
// =============================================================================

export interface AdminDeviceDetailsErrorProps {
  readonly error: Error & {
    digest?: string;
  };

  readonly reset: () => void;
}

// =============================================================================
// Error Boundary
// =============================================================================

export default function AdminDeviceDetailsError({
  error,
  reset,
}: AdminDeviceDetailsErrorProps) {
  return (
    <DevicePageContainer className="py-6">
      <div className="space-y-6">
        <DeviceDetailHeader
          title="Device Details"
          description="Review device identity, metadata, trust classification and lifecycle information."
        />

        <DeviceInlineAlert
          variant="danger"
          title="Something went wrong"
        >
          <div className="space-y-3">
            <p>
              {error.message ||
                'An unexpected error occurred while displaying device information.'}
            </p>

            {error.digest && (
              <p className="text-xs text-[var(--foreground-muted)]">
                Error reference: {error.digest}
              </p>
            )}

            <Button
              size="sm"
              variant="outline"
              onClick={reset}
            >
              Try again
            </Button>
          </div>
        </DeviceInlineAlert>
      </div>
    </DevicePageContainer>
  );
}
