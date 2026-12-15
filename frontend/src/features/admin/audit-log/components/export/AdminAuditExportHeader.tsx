
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Audit Export Header
 * -----------------------------------------------------------------------------
 *
 * Provides the heading and introduction for the Audit Log export page.
 *
 * Responsibilities:
 * - Identify the Audit Log export section.
 * - Explain the purpose of exporting audit records.
 * - Display optional page-level actions.
 * - Reuse the shared Audit Log section header.
 *
 * Design principles:
 * - Presentational component.
 * - No API requests.
 * - No internal state.
 * - No export execution logic.
 *
 * -------------------------------------------------------------------------- */

import type { ReactNode } from 'react';

import {
  AdminAuditLogSectionHeader,
} from '../shared/AdminAuditLogSectionHeader';

// =============================================================================
// Component Props
// =============================================================================

export interface AdminAuditExportHeaderProps {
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

export function AdminAuditExportHeader({
  actions,
  className,
}: AdminAuditExportHeaderProps) {
  return (
    <div className={className}>
      <AdminAuditLogSectionHeader
        title="Export Audit Events"
        description="Export recorded audit activity for authorized review, reporting and compliance purposes."
        actions={actions}
      />
    </div>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminAuditExportHeader;
