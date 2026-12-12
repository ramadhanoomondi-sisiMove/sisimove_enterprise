
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Cases Error Route
 * -----------------------------------------------------------------------------
 *
 * Route:
 * /admin/communications/support/cases
 *
 * Responsibilities:
 *
 * - Catch unexpected errors within the Support Cases route segment.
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

interface AdminSupportCasesErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

// =============================================================================
// Component
// =============================================================================

/**
 * Support Cases directory error boundary.
 */
export default function AdminSupportCasesError({
  error,
  reset,
}: AdminSupportCasesErrorProps) {
  useEffect(() => {
    // Replace with the application's error-monitoring integration when available.
    console.error('Admin Support Cases route error:', error);
  }, [error]);

  return (
    <div className="mx-auto w-full max-w-screen-2xl px-4 py-6 sm:px-6 lg:px-8">
      <AdminSupportErrorState
        title="Unable to load Support Cases"
        description="Something went wrong while loading the Support Cases directory. Please try again."
        retryAction={{
          label: 'Try again',
          onClick: reset,
        }}
      />
    </div>
  );
}
