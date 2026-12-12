
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Error Route
 * -----------------------------------------------------------------------------
 *
 * Route:
 * /admin/communications/support
 *
 * Responsibilities:
 *
 * - Catch unexpected errors within the Support route segment.
 * - Present a consistent Support error state.
 * - Allow users to retry rendering the affected route.
 * - Keep the error boundary isolated from feature-level data handling.
 *
 * -----------------------------------------------------------------------------
 */

'use client';

import { useEffect } from 'react';

import { AdminSupportErrorState } from '@/components/admin/communications/support/shared';

// =============================================================================
// Types
// =============================================================================

interface AdminSupportErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

// =============================================================================
// Component
// =============================================================================

/**
 * Support Control Center error boundary.
 */
export default function AdminSupportError({
  error,
  reset,
}: AdminSupportErrorProps) {
  useEffect(() => {
    // Report the route error to the application monitoring service here.
    // Avoid exposing internal error details to the user.
    console.error('Admin Support route error:', error);
  }, [error]);

  return (
    <div className="mx-auto w-full max-w-screen-2xl px-4 py-6 sm:px-6 lg:px-8">
      <AdminSupportErrorState
        title="Unable to load Support Control Center"
        description="Something went wrong while loading this section. Please try again."
        retryAction={{
          label: 'Try again',
          onClick: reset,
        }}
      />
    </div>
  );
}
