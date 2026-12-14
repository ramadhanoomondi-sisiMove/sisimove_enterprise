
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Platform Ownership Error Route
 * -----------------------------------------------------------------------------
 *
 * Route:
 * /admin/platform-ownership
 *
 * Responsibilities:
 * - Catch unexpected errors within the Platform Ownership route segment.
 * - Present a consistent Platform Ownership error state.
 * - Allow users to retry rendering the affected route.
 * - Keep the error boundary isolated from feature-level data handling.
 *
 * -----------------------------------------------------------------------------
 */

'use client';

// =============================================================================
// Dependencies
// =============================================================================

import {
  useEffect,
} from 'react';

// =============================================================================
// Shared Components
// =============================================================================

import {
  AdminPlatformOwnershipErrorState,
} from '@/features/admin/platform-ownership/components/shared';

// =============================================================================
// Types
// =============================================================================

interface AdminPlatformOwnershipErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

// =============================================================================
// Component
// =============================================================================

/**
 * Platform Ownership route error boundary.
 */
export default function AdminPlatformOwnershipError({
  error,
  reset,
}: AdminPlatformOwnershipErrorProps) {
  useEffect(() => {
    // Report the route error to the application monitoring service here.
    // Avoid exposing internal error details to the user.
    console.error(
      'Admin Platform Ownership route error:',
      error,
    );
  }, [error]);

  return (
    <div className="mx-auto w-full max-w-screen-2xl px-4 py-6 sm:px-6 lg:px-8">
      <AdminPlatformOwnershipErrorState
        title="Unable to load Platform Ownership"
        description="Something went wrong while loading this section. Please try again."
        retryAction={{
          label: 'Try again',
          onClick: reset,
        }}
      />
    </div>
  );
}
