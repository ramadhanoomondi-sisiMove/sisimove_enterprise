
import {
  AccountingReportHeader,
} from './AccountingReportHeader';

import type {
  AdminAccountingReportType,
} from '@/features/admin/finance/accounting/models/admin-accounting-reports.model';

// =============================================================================
// Types
// =============================================================================

interface AccountingReportDirectoryItem {
  readonly type: AdminAccountingReportType;
  readonly title: string;
  readonly description: string;
  readonly category: string;
}

export interface AccountingReportsDirectoryProps {
  readonly onSelect: (reportType: AdminAccountingReportType) => void;
  readonly selectedReport?: AdminAccountingReportType;
  readonly className?: string;
}

// =============================================================================
// Report Definitions
// =============================================================================

const ACCOUNTING_REPORTS: readonly AccountingReportDirectoryItem[] = [
  {
    type: 'TRIAL_BALANCE',
    title: 'Trial Balance',
    description:
      'Review account debit and credit balances and verify that total debits equal total credits.',
    category: 'Account Balances',
  },
  {
    type: 'GENERAL_LEDGER',
    title: 'General Ledger',
    description:
      'Inspect individual account transactions, journal references, and running balances.',
    category: 'Account Activity',
  },
  {
    type: 'JOURNAL_REGISTER',
    title: 'Journal Register',
    description:
      'Review journal entries, statuses, source references, and debit and credit totals.',
    category: 'Journal Activity',
  },
  {
    type: 'INCOME_STATEMENT',
    title: 'Income Statement',
    description:
      'Review revenue, expenses, and net income over a selected reporting period.',
    category: 'Financial Statements',
  },
  {
    type: 'BALANCE_SHEET',
    title: 'Balance Sheet',
    description:
      'Review assets, liabilities, and equity at a selected reporting date.',
    category: 'Financial Statements',
  },
];

// =============================================================================
// Component
// =============================================================================

export function AccountingReportsDirectory({
  onSelect,
  selectedReport,
  className,
}: AccountingReportsDirectoryProps) {
  return (
    <section
      aria-label="Accounting reports directory"
      className={[
        'space-y-6',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <AccountingReportHeader
        title="Accounting Reports"
        description="Select an accounting report to review your organisation's financial information."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {ACCOUNTING_REPORTS.map((report) => {
          const isSelected = selectedReport === report.type;

          return (
            <button
              key={report.type}
              type="button"
              onClick={() => onSelect(report.type)}
              aria-pressed={isSelected}
              className={[
                'group flex h-full flex-col items-start gap-4',
                'rounded-[var(--radius-lg)] border p-5 text-left',
                'transition-colors',
                'focus-visible:outline-none focus-visible:ring-2',
                'focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2',
                isSelected
                  ? 'border-[var(--brand)] bg-[var(--brand-soft)]'
                  : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] hover:bg-[var(--background-subtle)]',
              ].join(' ')}
            >
              <div className="flex w-full items-center justify-between gap-3">
                <span className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
                  {report.category}
                </span>

                <span
                  aria-hidden="true"
                  className={[
                    'text-lg transition-transform',
                    isSelected
                      ? 'text-[var(--brand)]'
                      : 'text-[var(--foreground-muted)] group-hover:translate-x-1',
                  ].join(' ')}
                >
                  →
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-semibold text-[var(--foreground)]">
                  {report.title}
                </h3>

                <p className="text-sm leading-6 text-[var(--foreground-secondary)]">
                  {report.description}
                </p>
              </div>

              <span
                className={[
                  'mt-auto text-sm font-medium',
                  isSelected
                    ? 'text-[var(--brand)]'
                    : 'text-[var(--foreground-secondary)]',
                ].join(' ')}
              >
                {isSelected ? 'Selected' : 'View report'}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default AccountingReportsDirectory;
