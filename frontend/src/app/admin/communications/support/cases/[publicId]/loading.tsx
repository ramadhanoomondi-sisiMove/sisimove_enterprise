
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Case Details Loading Route
 * -----------------------------------------------------------------------------
 *
 * Route:
 * /admin/communications/support/cases/:publicId
 *
 * Responsibilities:
 *
 * - Provide loading feedback for an individual Support Case.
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
 * Individual Support Case loading boundary.
 */
export default function AdminSupportCaseDetailsLoading() {
  return (
    <div
      className="mx-auto w-full max-w-screen-2xl px-4 py-6 sm:px-6 lg:px-8"
      aria-label="Loading Support Case"
    >
      <AdminSupportLoadingState
        variant="skeleton"
        rows={5}
        label="Loading Support Case details..."
      />
    </div>
  );
}
