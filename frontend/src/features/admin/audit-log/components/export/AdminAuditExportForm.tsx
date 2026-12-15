
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Audit Export Form
 * -----------------------------------------------------------------------------
 *
 * Collects the parameters required to export audit events.
 *
 * Responsibilities:
 * - Collect the export start date.
 * - Collect the export end date.
 * - Collect the maximum number of records.
 * - Display the supported export format.
 * - Delegate export execution to the parent component.
 *
 * Design principles:
 * - Presentational form component.
 * - No API requests.
 * - No internal state.
 * - Controlled form inputs.
 * - CSV is the only supported export format.
 *
 * Security:
 * - Does not bypass backend authorization.
 * - Does not modify audit records.
 *
 * -------------------------------------------------------------------------- */

import type {
  FormEvent,
} from 'react';

import { Button } from '@/components/ui';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Constants
// =============================================================================

const MAX_EXPORT_RECORDS = 10_000;

// =============================================================================
// Component Props
// =============================================================================

export interface AdminAuditExportFormProps {
  /**
   * Export start date in YYYY-MM-DD format.
   */
  fromDate: string;

  /**
   * Export end date in YYYY-MM-DD format.
   */
  toDate: string;

  /**
   * Maximum number of records to export.
   */
  limit: number;

  /**
   * Called when the start date changes.
   */
  onFromDateChange: (value: string) => void;

  /**
   * Called when the end date changes.
   */
  onToDateChange: (value: string) => void;

  /**
   * Called when the export limit changes.
   */
  onLimitChange: (value: number) => void;

  /**
   * Called when the export form is submitted.
   */
  onSubmit: () => void;

  /**
   * Indicates whether an export is being processed.
   */
  isExporting?: boolean;

  /**
   * Optional validation or export error.
   */
  error?: string;

  /**
   * Optional additional CSS classes.
   */
  className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminAuditExportForm({
  fromDate,
  toDate,
  limit,
  onFromDateChange,
  onToDateChange,
  onLimitChange,
  onSubmit,
  isExporting = false,
  error,
  className,
}: AdminAuditExportFormProps) {
  const hasInvalidDateRange =
    Boolean(fromDate && toDate && fromDate > toDate);

  const hasInvalidLimit =
    !Number.isInteger(limit) ||
    limit < 1 ||
    limit > MAX_EXPORT_RECORDS;

  const isInvalid =
    hasInvalidDateRange || hasInvalidLimit;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isInvalid || isExporting) {
      return;
    }

    onSubmit();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        'rounded-xl border border-[var(--border)]',
        'bg-[var(--surface)] p-5 sm:p-6',
        className,
      )}
    >
      {/* ------------------------------------------------------------------- */}
      {/* Form Heading                                                        */}
      {/* ------------------------------------------------------------------- */}

      <div>
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          Export configuration
        </h3>

        <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
          Specify the date range and maximum number of audit records.
        </p>
      </div>

      {/* ------------------------------------------------------------------- */}
      {/* Export Format                                                       */}
      {/* ------------------------------------------------------------------- */}

      <div className="mt-6">
        <label
          htmlFor="admin-audit-export-format"
          className="mb-2 block text-sm font-medium text-[var(--foreground)]"
        >
          Export format
        </label>

        <input
          id="admin-audit-export-format"
          type="text"
          value="CSV"
          readOnly
          aria-readonly="true"
          className={cn(
            'h-10 w-full rounded-lg border',
            'border-[var(--border)] bg-[var(--surface-secondary)]',
            'px-3 text-sm text-[var(--foreground)]',
          )}
        />

        <p className="mt-1 text-xs text-[var(--foreground-secondary)]">
          CSV is the currently supported backend export format.
        </p>
      </div>

      {/* ------------------------------------------------------------------- */}
      {/* Date Range                                                          */}
      {/* ------------------------------------------------------------------- */}

      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="admin-audit-export-from-date"
            className="mb-2 block text-sm font-medium text-[var(--foreground)]"
          >
            From date
          </label>

          <input
            id="admin-audit-export-from-date"
            type="date"
            value={fromDate}
            max={toDate || undefined}
            onChange={(event) => onFromDateChange(event.target.value)}
            disabled={isExporting}
            className={cn(
              'h-10 w-full rounded-lg border',
              'border-[var(--border)] bg-[var(--surface)]',
              'px-3 text-sm text-[var(--foreground)]',
              'focus:outline-none focus:ring-2 focus:ring-[var(--ring)]',
              'disabled:cursor-not-allowed disabled:opacity-60',
            )}
          />
        </div>

        <div>
          <label
            htmlFor="admin-audit-export-to-date"
            className="mb-2 block text-sm font-medium text-[var(--foreground)]"
          >
            To date
          </label>

          <input
            id="admin-audit-export-to-date"
            type="date"
            value={toDate}
            min={fromDate || undefined}
            onChange={(event) => onToDateChange(event.target.value)}
            disabled={isExporting}
            className={cn(
              'h-10 w-full rounded-lg border',
              'border-[var(--border)] bg-[var(--surface)]',
              'px-3 text-sm text-[var(--foreground)]',
              'focus:outline-none focus:ring-2 focus:ring-[var(--ring)]',
              'disabled:cursor-not-allowed disabled:opacity-60',
            )}
          />
        </div>
      </div>

      {/* ------------------------------------------------------------------- */}
      {/* Record Limit                                                        */}
      {/* ------------------------------------------------------------------- */}

      <div className="mt-5">
        <label
          htmlFor="admin-audit-export-limit"
          className="mb-2 block text-sm font-medium text-[var(--foreground)]"
        >
          Maximum records
        </label>

        <input
          id="admin-audit-export-limit"
          type="number"
          min={1}
          max={MAX_EXPORT_RECORDS}
          step={1}
          value={limit}
          onChange={(event) => {
            const value = Number(event.target.value);

            onLimitChange(
              Number.isNaN(value) ? 0 : value,
            );
          }}
          disabled={isExporting}
          required
          className={cn(
            'h-10 w-full rounded-lg border',
            'border-[var(--border)] bg-[var(--surface)]',
            'px-3 text-sm text-[var(--foreground)]',
            'focus:outline-none focus:ring-2 focus:ring-[var(--ring)]',
            'disabled:cursor-not-allowed disabled:opacity-60',
          )}
        />

        <p className="mt-1 text-xs text-[var(--foreground-secondary)]">
          Enter a value between 1 and {MAX_EXPORT_RECORDS.toLocaleString('en-KE')}.
        </p>
      </div>

      {/* ------------------------------------------------------------------- */}
      {/* Validation and Error Messages                                       */}
      {/* ------------------------------------------------------------------- */}

      {hasInvalidDateRange ? (
        <p
          role="alert"
          className="mt-4 text-sm text-[var(--danger)]"
        >
          The start date cannot be later than the end date.
        </p>
      ) : null}

      {hasInvalidLimit ? (
        <p
          role="alert"
          className="mt-4 text-sm text-[var(--danger)]"
        >
          The record limit must be between 1 and {MAX_EXPORT_RECORDS.toLocaleString('en-KE')}.
        </p>
      ) : null}

      {error ? (
        <p
          role="alert"
          className="mt-4 text-sm text-[var(--danger)]"
        >
          {error}
        </p>
      ) : null}

      {/* ------------------------------------------------------------------- */}
      {/* Submit                                                              */}
      {/* ------------------------------------------------------------------- */}

      <div className="mt-6 flex justify-end">
        <Button
          type="submit"
          variant="primary"
          disabled={isInvalid || isExporting}
          loading={isExporting}
        >
          Export audit events
        </Button>
      </div>
    </form>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminAuditExportForm;
