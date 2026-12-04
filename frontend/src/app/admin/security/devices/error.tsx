
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Device Management Error Boundary
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Catch errors occurring within the Devices route.
// - Present a consistent administrative error state.
// - Allow users to retry rendering the Devices route.
// - Keep route-level error handling separate from feature-level errors.
//
// Architecture:
// - Next.js manages route-level error boundaries.
// - DeviceDirectory and DeviceOverview manage their own data errors.
// - This boundary handles unexpected route rendering errors.
//
// -----------------------------------------------------------------------------

import { useEffect } from 'react';

import {
  DevicePageContainer,
} from '@/components/admin/security/devices/layout';

import {
  ErrorState,
} from '@/components/ui';

interface AdminDevicesErrorProps {
  readonly error: Error & {
    digest?: string;
  };

  readonly reset: () => void;
}

export default function AdminDevicesError({
  error,
  reset,
}: AdminDevicesErrorProps) {
  useEffect(() => {
    // Replace with your application error-reporting integration if available.
    console.error(
      'Admin Devices route error:',
      error,
    );
  }, [error]);

  return (
    <DevicePageContainer className="py-6">
      <ErrorState
        title="Unable to load device management"
        description="Something went wrong while displaying the device management page. Please try again."
        retryAction={{
          label: 'Try again',
          onClick: reset,
        }}
      />
    </DevicePageContainer>
  );
}
