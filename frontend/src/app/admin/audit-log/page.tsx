
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Audit Log Overview Route
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Expose the Admin Audit Log overview route.
 * - Delegate rendering to the feature-level overview page.
 * - Keep the App Router layer free from business logic.
 *
 * Architecture:
 * - Route layer: URL and page composition.
 * - Feature layer: data fetching, state management and UI.
 *
 * -------------------------------------------------------------------------- */

import { AdminAuditLogOverviewPage } from '@/features/admin/audit-log/pages/AdminAuditLogOverviewPage';

// =============================================================================
// Page
// =============================================================================

export default function AdminAuditLogPage() {
  return <AdminAuditLogOverviewPage />;
}
