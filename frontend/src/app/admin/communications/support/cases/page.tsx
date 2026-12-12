
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Cases Route
 * -----------------------------------------------------------------------------
 *
 * Route:
 * /admin/communications/support/cases
 *
 * Responsibilities:
 *
 * - Render the Support Cases directory.
 * - Delegate case listing, filtering, and interactions to the support feature.
 * - Keep the App Router entry point lightweight.
 *
 * -----------------------------------------------------------------------------
 */

import { AdminSupportCasesPage } from '@/components/admin/communications/support/pages/AdminSupportCasesPage';

// =============================================================================
// Page
// =============================================================================

/**
 * Support Cases directory route.
 */
export default function AdminSupportCasesRoute() {
  return <AdminSupportCasesPage />;
}
