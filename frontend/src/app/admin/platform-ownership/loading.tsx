
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Platform Ownership Loading Route
 * -----------------------------------------------------------------------------
 *
 * Route:
 * /admin/platform-ownership
 *
 * Responsibilities:
 * - Provide immediate loading feedback for Platform Ownership.
 * - Reuse the shared Platform Ownership loading component.
 * - Keep the loading boundary independent of client-side data hooks.
 *
 * -----------------------------------------------------------------------------
 */

import {
  AdminPlatformOwnershipLoadingState,
} from '@/features/admin/platform-ownership/components/shared';

// =============================================================================
// Loading
// =============================================================================

/**
 * Platform Ownership loading boundary.
 */
export default function AdminPlatformOwnershipLoading() {
  return (
    <div
      className="mx-auto w-full max-w-screen-2xl px-4 py-6 sm:px-6 lg:px-8"
      aria-label="Loading Platform Ownership"
    >
      <AdminPlatformOwnershipLoadingState
        label="Loading Platform Ownership..."
        showDetails
      />
    </div>
  );
}
