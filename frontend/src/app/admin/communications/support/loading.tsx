
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Loading Route
 * -----------------------------------------------------------------------------
 *
 * Route:
 * /admin/communications/support
 *
 * Responsibilities:
 *
 * - Provide immediate loading feedback for the Support Control Center.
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
 * Support Control Center loading boundary.
 */
export default function AdminSupportLoading() {
  return (
    <div
      className="mx-auto w-full max-w-screen-2xl px-4 py-6 sm:px-6 lg:px-8"
      aria-label="Loading Support Control Center"
    >
      <AdminSupportLoadingState
        variant="skeleton"
        rows={5}
        label="Loading Support Control Center..."
      />
    </div>
  );
}
