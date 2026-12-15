// -----------------------------------------------------------------------------
// sisiMove — Admin Audit Log Overview Header
// -----------------------------------------------------------------------------
//
// Provides the heading and introduction for the Audit Log overview page.
//
// Responsibilities:
// - Identify the Audit Log overview.
// - Explain the purpose of the page.
// - Display optional page-level actions.
// - Reuse the shared section header component.
//
// Design principles:
// - Presentational component.
// - No API requests.
// - No internal state.
// - No authorization or mutation logic.
//
// -----------------------------------------------------------------------------

import type { ReactNode } from 'react';

import {
  AdminAuditLogSectionHeader,
} from '../shared/AdminAuditLogSectionHeader';

// =============================================================================
// Component Props
// =============================================================================

export interface AdminAuditLogOverviewHeaderProps {
  /**
   * Optional actions displayed alongside the heading.
   */
  actions?: ReactNode;

  /**
   * Optional additional CSS classes.
   */
  className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminAuditLogOverviewHeader({
  actions,
  className,
}: AdminAuditLogOverviewHeaderProps) {
  return (
    <div className={className}>
      <AdminAuditLogSectionHeader
        title="Audit Log"
        description="Review and monitor recorded platform events, security activity, and platform ownership changes."
        actions={actions}
      />
    </div>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminAuditLogOverviewHeader;