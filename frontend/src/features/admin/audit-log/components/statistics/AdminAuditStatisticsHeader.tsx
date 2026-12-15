
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Audit Statistics Header
 * -----------------------------------------------------------------------------
 *
 * Provides the heading and introduction for the Audit Statistics page.
 *
 * Responsibilities:
 * - Identify the Audit Statistics section.
 * - Explain the purpose of the statistics page.
 * - Display optional page-level actions.
 * - Reuse the shared Audit Log section header.
 *
 * Design principles:
 * - Presentational component.
 * - No API requests.
 * - No internal state.
 * - No statistics calculations.
 *
 * -------------------------------------------------------------------------- */

import type { ReactNode } from 'react';

import {
  AdminAuditLogSectionHeader,
} from '../shared/AdminAuditLogSectionHeader';

// =============================================================================
// Component Props
// =============================================================================

export interface AdminAuditStatisticsHeaderProps {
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

export function AdminAuditStatisticsHeader({
  actions,
  className,
}: AdminAuditStatisticsHeaderProps) {
  return (
    <div className={className}>
      <AdminAuditLogSectionHeader
        title="Audit Statistics"
        description="Analyse recorded platform activity, event categories, event sources and audit trends."
        actions={actions}
      />
    </div>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminAuditStatisticsHeader;
