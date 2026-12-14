
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Platform Ownership Overview Route
 * -----------------------------------------------------------------------------
 *
 * Route:
 * /admin/platform-ownership
 *
 * Responsibilities:
 * - Render the Platform Ownership overview page.
 * - Delegate data retrieval and presentation to the ownership feature.
 * - Keep the App Router entry point lightweight.
 *
 * -----------------------------------------------------------------------------
 */

import {
  AdminPlatformOwnershipOverviewPage,
} from '@/features/admin/platform-ownership/components/pages';

// =============================================================================
// Page
// =============================================================================

/**
 * Platform Ownership Control Center landing page.
 */
export default function AdminPlatformOwnershipPage() {
  return (
    <AdminPlatformOwnershipOverviewPage />
  );
}
