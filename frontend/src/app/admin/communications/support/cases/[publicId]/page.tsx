
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Case Details Route
 * -----------------------------------------------------------------------------
 *
 * Route:
 * /admin/communications/support/cases/:publicId
 *
 * Responsibilities:
 *
 * - Resolve the public ID of the requested support case.
 * - Pass the identifier to the feature-level details page.
 * - Delegate data retrieval and presentation to the support feature.
 * - Keep the App Router entry point lightweight.
 *
 * -----------------------------------------------------------------------------
 */

import { AdminSupportCaseDetailsPage } from '@/components/admin/communications/support/pages/AdminSupportCaseDetailsPage';

// =============================================================================
// Types
// =============================================================================

interface AdminSupportCaseDetailsRouteProps {
  params: Promise<{
    publicId: string;
  }>;
}

// =============================================================================
// Page
// =============================================================================

/**
 * Individual Support Case details route.
 */
export default async function AdminSupportCaseDetailsRoute({
  params,
}: AdminSupportCaseDetailsRouteProps) {
  const { publicId } = await params;

  return (
    <AdminSupportCaseDetailsPage
      supportCasePublicId={publicId}
    />
  );
}
