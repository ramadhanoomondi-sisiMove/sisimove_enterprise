
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Cases Loading Route
 * -----------------------------------------------------------------------------
 *
 * Route:
 * /admin/communications/support/cases
 *
 * Responsibilities:
 *
 * - Provide immediate loading feedback for the Support Cases directory.
 * - Reuse the shared Support loading component.
 * - Keep the loading boundary independent of client-side data hooks.
 *
 * -----------------------------------------------------------------------------
 */

import { AdminSupportLoadingState } from '@/components/admin/communications/support/shared';

// =============================================================================
// Loading
// =============================================================================

/**
 * Support Cases directory loading boundary.
 */
export default function AdminSupportCasesLoading() {
  return (
    <div
      className="mx-auto w-full max-w-screen-2xl px-4 py-6 sm:px-6 lg:px-8"
      aria-label="Loading Support Cases"
    >
      <AdminSupportLoadingState
        variant="skeleton"
        rows={6}
        label="Loading Support Cases..."
      />
    </div>
  );
}
