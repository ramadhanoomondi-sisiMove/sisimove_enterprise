
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Audit Export Summary
 * -----------------------------------------------------------------------------
 *
 * Displays a read-only summary of the configured audit export.
 *
 * Responsibilities:
 * - Display the selected export format.
 * - Display the selected date range.
 * - Display the configured record limit.
 * - Explain the export scope.
 *
 * Design principles:
 * - Presentational component.
 * - No API requests.
 * - No internal state.
 * - No export execution logic.
 * - Does not independently determine export availability.
 *
 * -------------------------------------------------------------------------- */

import { FileSpreadsheet, CalendarDays, ListChecks } from 'lucide-react';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Component Props
// =============================================================================

export interface AdminAuditExportSummaryProps {
  /**
   * Export start date in YYYY-MM-DD format.
   */
  fromDate: string;

  /**
   * Export end date in YYYY-MM-DD format.
   */
  toDate: string;

  /**
   * Maximum number of records configured for export.
   */
  limit: number;

  /**
   * Optional additional CSS classes.
   */
  className?: string;
}

// =============================================================================
// Formatting
// =============================================================================

function formatDate(value: string): string {
  if (!value) {
    return 'Not specified';
  }

  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return 'Invalid date';
  }

  return new Intl.DateTimeFormat('en-KE', {
    dateStyle: 'medium',
  }).format(date);
}

function formatLimit(value: number): string {
  if (!Number.isInteger(value) || value < 1) {
    return 'Invalid limit';
  }

  return new Intl.NumberFormat('en-KE').format(value);
}

// =============================================================================
// Summary Item
// =============================================================================

interface SummaryItemProps {
  label: string;
  value: string;
  icon: React.ComponentType<{
    className?: string;
    'aria-hidden'?: boolean;
  }>;
}

function SummaryItem({
  label,
  value,
  icon: Icon,
}: SummaryItemProps) {
  return (
    <div className="flex items-start gap-3">
      <div
        className={cn(
          'flex h-9 w-9 shrink-0 items-center justify-center',
          'rounded-lg bg-[var(--surface-secondary)]',
          'text-[var(--foreground-secondary)]',
        )}
        aria-hidden="true"
      >
        <Icon className="h-4 w-4" />
      </div>

      <div className="min-w-0">
        <p className="text-xs font-medium text-[var(--foreground-secondary)]">
          {label}
        </p>

        <p className="mt-1 break-words text-sm font-semibold text-[var(--foreground)]">
          {value}
        </p>
      </div>
    </div>
  );
}

// =============================================================================
// Component
// =============================================================================

export function AdminAuditExportSummary({
  fromDate,
  toDate,
  limit,
  className,
}: AdminAuditExportSummaryProps) {
  const dateRange =
    fromDate || toDate
      ? `${formatDate(fromDate)} – ${formatDate(toDate)}`
      : 'All available dates';

  return (
    <section
      aria-labelledby="admin-audit-export-summary-title"
      className={cn(
        'rounded-xl border border-[var(--border)]',
        'bg-[var(--surface)] p-5 sm:p-6',
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <div
          className={cn(
            'flex h-10 w-10 items-center justify-center',
            'rounded-lg bg-[var(--surface-secondary)]',
            'text-[var(--foreground-secondary)]',
          )}
          aria-hidden="true"
        >
          <FileSpreadsheet className="h-5 w-5" />
        </div>

        <div>
          <h3
            id="admin-audit-export-summary-title"
            className="text-sm font-semibold text-[var(--foreground)]"
          >
            Export summary
          </h3>

          <p className="mt-1 text-xs text-[var(--foreground-secondary)]">
            Review the configured export parameters.
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
        <SummaryItem
          label="Export format"
          value="CSV"
          icon={FileSpreadsheet}
        />

        <SummaryItem
          label="Date range"
          value={dateRange}
          icon={CalendarDays}
        />

        <SummaryItem
          label="Maximum records"
          value={formatLimit(limit)}
          icon={ListChecks}
        />
      </div>

      <div className="mt-5 border-t border-[var(--border)] pt-4">
        <p className="text-xs leading-5 text-[var(--foreground-secondary)]">
          The export contains audit event fields permitted by the
          backend response contract. The configured record limit
          is a maximum, not a guarantee that this number of records
          will be exported.
        </p>
      </div>
    </section>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminAuditExportSummary;
