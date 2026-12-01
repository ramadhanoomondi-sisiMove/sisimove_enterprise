
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Accounting Report Filters
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Render report-specific filter controls.
 * - Render shared currency and accounting period filters.
 * - Emit typed filter changes to the parent component.
 * - Use existing Accounting account and period models.
 *
 * Non-responsibilities:
 * - Fetch accounts or accounting periods.
 * - Execute report API requests.
 * - Construct API query strings.
 * - Calculate report values.
 * - Apply accounting reporting rules.
 *
 * Architecture:
 * - Account and period data are supplied by the parent.
 * - Date values are emitted as ISO 8601 timestamps with explicit timezone.
 * - Report-specific filter visibility is determined by reportType.
 *
 * -----------------------------------------------------------------------------
 */

import type {
  AdminAccountingCurrency,
  AdminAccountingDateRange,
} from '@/features/admin/finance/accounting/models';

import type {
  AdminAccountingAccount,
} from '@/features/admin/finance/accounting/models';

import type {
  AdminAccountingPeriod,
} from '@/features/admin/finance/accounting/models';

import type {
  AdminAccountingReportQuery,
  AdminAccountingReportType,
} from '@/features/admin/finance/accounting/models';

// =============================================================================
// Types
// =============================================================================

export interface AccountingReportFilterChanges {
  readonly asOfDate?: string | undefined;

  readonly dateRange?: AdminAccountingDateRange;

  readonly accountPublicId?: string | undefined;

  readonly periodPublicId?: string | undefined;

  readonly currency?: AdminAccountingCurrency | undefined;
}

export interface AccountingReportFiltersProps {
  readonly reportType: AdminAccountingReportType;

  readonly filters: AdminAccountingReportQuery;

  readonly accounts?: readonly AdminAccountingAccount[];

  readonly periods?: readonly AdminAccountingPeriod[];

  readonly isLoadingAccounts?: boolean;

  readonly isLoadingPeriods?: boolean;

  readonly onChange: (
    updates: AccountingReportFilterChanges,
  ) => void;

  readonly onReset?: () => void;

  readonly className?: string;
}

// =============================================================================
// Helpers
// =============================================================================

/**
 * Converts an ISO timestamp into a local datetime-local input value.
 *
 * datetime-local does not carry timezone information.
 * The conversion preserves the displayed local date and time.
 */
function toDateTimeLocalValue(
  value?: string,
): string {
  if (!value) {
    return '';
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  const localDate = new Date(
    date.getTime() - date.getTimezoneOffset() * 60_000,
  );

  return localDate.toISOString().slice(0, 16);
}

/**
 * Converts a datetime-local value into an ISO timestamp.
 *
 * The browser interprets the supplied value in local time.
 * toISOString() produces a UTC timestamp with an explicit Z timezone.
 */
function toIsoTimestamp(
  value: string,
): string | undefined {
  if (!value) {
    return undefined;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return undefined;
  }

  return date.toISOString();
}

function updateDateRange(
  current: AdminAccountingDateRange | undefined,
  field: 'from' | 'to',
  value: string,
): AdminAccountingDateRange {
  const timestamp = toIsoTimestamp(value);

  const from = field === 'from'
    ? timestamp
    : current?.from;

  const to = field === 'to'
    ? timestamp
    : current?.to;

  return {
    ...(from ? { from } : {}),
    ...(to ? { to } : {}),
  };
}

// =============================================================================
// Shared Field Styling
// =============================================================================

const labelClassName =
  'block text-sm font-medium text-[var(--foreground)]';

const inputClassName = [
  'mt-1.5 w-full min-w-0 rounded-md border',
  'border-[var(--border)] bg-[var(--background)]',
  'px-3 py-2 text-sm text-[var(--foreground)]',
  'outline-none transition-colors',
  'focus-visible:border-[var(--primary)]',
  'focus-visible:ring-2 focus-visible:ring-[var(--primary)]/20',
  'disabled:cursor-not-allowed disabled:opacity-60',
].join(' ');

// =============================================================================
// Component
// =============================================================================

export function AccountingReportFilters({
  reportType,
  filters,
  accounts = [],
  periods = [],
  isLoadingAccounts = false,
  isLoadingPeriods = false,
  onChange,
  onReset,
  className,
}: AccountingReportFiltersProps) {
  const usesAsOfDate =
    reportType === 'TRIAL_BALANCE' ||
    reportType === 'BALANCE_SHEET';

  const usesDateRange =
    reportType === 'GENERAL_LEDGER' ||
    reportType === 'INCOME_STATEMENT' ||
    reportType === 'JOURNAL_REGISTER';

  const usesAccountFilter =
    reportType === 'GENERAL_LEDGER';

  return (
    <section
      aria-label="Accounting report filters"
      className={[
        'rounded-lg border border-[var(--border)]',
        'bg-[var(--background)] p-4',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Report filters
          </h3>

          <p className="text-xs text-[var(--foreground-muted)]">
            Configure the reporting criteria.
          </p>
        </div>

        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className={[
              'text-sm font-medium',
              'text-[var(--foreground-secondary)]',
              'transition-colors hover:text-[var(--foreground)]',
              'focus-visible:rounded-sm focus-visible:outline-none',
              'focus-visible:ring-2 focus-visible:ring-[var(--primary)]',
            ].join(' ')}
          >
            Reset filters
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

        {/* ----------------------------------------------------------------- */}
        {/* As-Of Date                                                        */}
        {/* ----------------------------------------------------------------- */}

        {usesAsOfDate && (
          <div>
            <label
              htmlFor="accounting-report-as-of-date"
              className={labelClassName}
            >
              As of date and time
            </label>

            <input
              id="accounting-report-as-of-date"
              type="datetime-local"
              value={toDateTimeLocalValue(filters.asOfDate)}
              onChange={(event) => {
                onChange({
                  asOfDate: toIsoTimestamp(event.target.value),
                });
              }}
              className={inputClassName}
            />
          </div>
        )}

        {/* ----------------------------------------------------------------- */}
        {/* General Ledger Account                                           */}
        {/* ----------------------------------------------------------------- */}

        {usesAccountFilter && (
          <div>
            <label
              htmlFor="accounting-report-account"
              className={labelClassName}
            >
              Accounting account
            </label>

            <select
              id="accounting-report-account"
              value={filters.accountPublicId ?? ''}
              onChange={(event) => {
                onChange({
                  accountPublicId: event.target.value || undefined,
                });
              }}
              disabled={isLoadingAccounts}
              className={inputClassName}
            >
              <option value="">
                {isLoadingAccounts
                  ? 'Loading accounts...'
                  : 'Select an account'}
              </option>

              {accounts.map((account) => (
                <option
                  key={account.publicId}
                  value={account.publicId}
                >
                  {account.code} — {account.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* ----------------------------------------------------------------- */}
        {/* Entry Date Range                                                 */}
        {/* ----------------------------------------------------------------- */}

        {usesDateRange && (
          <>
            <div>
              <label
                htmlFor="accounting-report-date-from"
                className={labelClassName}
              >
                Entry date from
              </label>

              <input
                id="accounting-report-date-from"
                type="datetime-local"
                value={toDateTimeLocalValue(filters.dateRange?.from)}
                onChange={(event) => {
                  onChange({
                    dateRange: updateDateRange(
                      filters.dateRange,
                      'from',
                      event.target.value,
                    ),
                  });
                }}
                className={inputClassName}
              />
            </div>

            <div>
              <label
                htmlFor="accounting-report-date-to"
                className={labelClassName}
              >
                Entry date to
              </label>

              <input
                id="accounting-report-date-to"
                type="datetime-local"
                value={toDateTimeLocalValue(filters.dateRange?.to)}
                onChange={(event) => {
                  onChange({
                    dateRange: updateDateRange(
                      filters.dateRange,
                      'to',
                      event.target.value,
                    ),
                  });
                }}
                className={inputClassName}
              />
            </div>
          </>
        )}

        {/* ----------------------------------------------------------------- */}
        {/* Accounting Period                                                */}
        {/* ----------------------------------------------------------------- */}

        <div>
          <label
            htmlFor="accounting-report-period"
            className={labelClassName}
          >
            Accounting period
          </label>

          <select
            id="accounting-report-period"
            value={filters.periodPublicId ?? ''}
            onChange={(event) => {
              onChange({
                periodPublicId: event.target.value || undefined,
              });
            }}
            disabled={isLoadingPeriods}
            className={inputClassName}
          >
            <option value="">
              {isLoadingPeriods
                ? 'Loading periods...'
                : 'All accounting periods'}
            </option>

            {periods.map((period) => (
              <option
                key={period.publicId}
                value={period.publicId}
              >
                {period.name} ({period.status})
              </option>
            ))}
          </select>
        </div>

        {/* ----------------------------------------------------------------- */}
        {/* Currency                                                         */}
        {/* ----------------------------------------------------------------- */}

        <div>
          <label
            htmlFor="accounting-report-currency"
            className={labelClassName}
          >
            Currency
          </label>

          <select
            id="accounting-report-currency"
            value={filters.currency ?? ''}
            onChange={(event) => {
              onChange({
                currency: event.target.value === 'KES'
                  ? 'KES'
                  : undefined,
              });
            }}
            className={inputClassName}
          >
            <option value="">
              All currencies
            </option>

            <option value="KES">
              KES — Kenyan Shilling
            </option>
          </select>
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AccountingReportFilters;
