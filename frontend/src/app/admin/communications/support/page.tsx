
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Overview Route
 * -----------------------------------------------------------------------------
 *
 * Route:
 * /admin/communications/support
 *
 * Responsibilities:
 *
 * - Render the Support Control Center overview page.
 * - Delegate overview data and presentation to the support feature.
 * - Keep the App Router entry point lightweight.
 *
 * -----------------------------------------------------------------------------
 */

import { AdminSupportOverviewPage } from '@/components/admin/communications/support/pages/AdminSupportOverviewPage';

// =============================================================================
// Page
// =============================================================================

/**
 * Support Control Center landing page.
 */
export default function AdminSupportPage() {
  return <AdminSupportOverviewPage />;
}
