
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Case Details Error Route
 * -----------------------------------------------------------------------------
 *
 * Route:
 * /admin/communications/support/cases/:publicId
 *
 * Responsibilities:
 *
 * - Catch unexpected errors within the individual Support Case route.
 * - Present a consistent Support error state.
 * - Allow users to retry rendering the affected route.
 * - Avoid exposing internal error details to users.
 *
 * -----------------------------------------------------------------------------
 */

'use client';

import { useEffect } from 'react';

import { AdminSupportErrorState } from '@/components/admin/communications/support/shared';

// =============================================================================
// Types
// =============================================================================

interface AdminSupportCaseDetailsErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

// =============================================================================
// Component
// =============================================================================

/**
 * Individual Support Case error boundary.
 */
export default function AdminSupportCaseDetailsError({
  error,
  reset,
}: AdminSupportCaseDetailsErrorProps) {
  useEffect(() => {
    // Replace with the application's error-monitoring integration when available.
    console.error('Admin Support Case details route error:', error);
  }, [error]);

  return (
    <div className="mx-auto w-full max-w-screen-2xl px-4 py-6 sm:px-6 lg:px-8">
      <AdminSupportErrorState
        title="Unable to load Support Case"
        description="Something went wrong while loading this case. Please try again."
        retryAction={{
          label: 'Try again',
          onClick: reset,
        }}
      />
    </div>
  );
}
