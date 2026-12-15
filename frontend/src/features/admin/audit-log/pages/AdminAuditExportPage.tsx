
'use client';

// -----------------------------------------------------------------------------
// SisiMove — Admin Audit Export Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Connect the audit export interface to the export mutation.
// - Submit the selected date range and export limit.
// - Expose mutation loading and error states.
// - Display the returned export result.
// - Keep API execution outside presentation components.
//
// Security:
// - Export access is controlled by backend audit-log:read permission.
// - Only normalized audit-event response fields are displayed.
// - No raw StoredEvent payload or unrestricted ownership metadata is exposed.
//
// -----------------------------------------------------------------------------

import type {
  AdminAuditEventExport,
} from '../models';

import {
  useAdminAuditEventExport,
} from '../hooks/export/useAdminAuditEventExport';

import {
  AdminAuditExport,
} from '../components/export';

// =============================================================================
// Types
// =============================================================================

export interface AdminAuditExportPageProps {
  /**
   * Additional root element classes.
   */
  readonly className?: string;
}

// =============================================================================
// Page
// =============================================================================

export function AdminAuditExportPage({
  className,
}: AdminAuditExportPageProps) {
  // ---------------------------------------------------------------------------
  // Export Mutation
  // ---------------------------------------------------------------------------

  const exportMutation = useAdminAuditEventExport();

  // ---------------------------------------------------------------------------
  // Export Handler
  // ---------------------------------------------------------------------------

  const handleExport = async (request: {
    readonly fromDate: string;
    readonly toDate: string;
    readonly limit: number;
  }): Promise<void> => {
    await exportMutation.mutateAsync(request);
  };

  // ---------------------------------------------------------------------------
  // Result
  // ---------------------------------------------------------------------------

  const result: AdminAuditEventExport | undefined =
    exportMutation.data;

  // ---------------------------------------------------------------------------
  // Error
  // ---------------------------------------------------------------------------

  const error = exportMutation.error?.message;

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <AdminAuditExport
      className={className}
      isExporting={exportMutation.isPending}
      result={result}
      error={error}
      onExport={handleExport}
    />
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminAuditExportPage;
