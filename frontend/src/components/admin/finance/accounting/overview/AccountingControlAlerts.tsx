import type { AdminAccountingAccount } from '@/features/admin/finance/accounting/models/admin-accounting-account.model';
import type { AdminAccountingJournal } from '@/features/admin/finance/accounting/models/admin-accounting-journal.model';
import type { AdminAccountingPeriod } from '@/features/admin/finance/accounting/models/admin-accounting-period.model';

export interface AccountingControlAlertsProps {
  readonly accounts: readonly AdminAccountingAccount[];
  readonly journals: readonly AdminAccountingJournal[];
  readonly periods: readonly AdminAccountingPeriod[];
  readonly className?: string;
}

interface ControlNotice {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly tone: 'warning' | 'danger' | 'info';
}

export function AccountingControlAlerts({
  accounts,
  journals,
  periods,
  className = '',
}: AccountingControlAlertsProps) {
  const notices: ControlNotice[] = [];

  const unbalancedJournals = journals.filter((journal) => journal.isUnbalanced);
  const drafts = journals.filter((journal) => journal.isDraft);
  const closedPeriods = periods.filter((period) => period.isClosed);
  const inactiveAccounts = accounts.filter((account) => account.isInactive);
  const unusableAccounts = accounts.filter((account) => !account.isUsable);

  if (unbalancedJournals.length > 0) {
    notices.push({
      id: 'unbalanced-journals',
      title: 'Unbalanced journals in current results',
      description: `${unbalancedJournals.length} returned journal record(s) are marked unbalanced by the backend.`,
      tone: 'danger',
    });
  }

  if (drafts.length > 0) {
    notices.push({
      id: 'draft-journals',
      title: 'Draft journals present',
      description: `${drafts.length} returned journal record(s) are still in draft status.`,
      tone: 'info',
    });
  }

  if (inactiveAccounts.length > 0) {
    notices.push({
      id: 'inactive-accounts',
      title: 'Inactive accounts present',
      description: `${inactiveAccounts.length} returned account record(s) are inactive.`,
      tone: 'warning',
    });
  }

  if (unusableAccounts.length > 0) {
    notices.push({
      id: 'unusable-accounts',
      title: 'Accounts marked unusable',
      description: `${unusableAccounts.length} returned account record(s) are marked unusable by the backend.`,
      tone: 'warning',
    });
  }

  if (closedPeriods.length > 0) {
    notices.push({
      id: 'closed-periods',
      title: 'Closed periods present',
      description: `${closedPeriods.length} returned accounting period(s) are closed.`,
      tone: 'info',
    });
  }

  const toneClasses: Record<ControlNotice['tone'], string> = {
    warning: 'border-[var(--warning)] bg-[var(--warning-soft)]',
    danger: 'border-[var(--danger)] bg-[var(--danger-soft)]',
    info: 'border-[var(--border-strong)] bg-[var(--background-subtle)]',
  };

  return (
    <section
      className={[
        'rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5',
        className,
      ].join(' ')}
      aria-labelledby="accounting-control-alerts-title"
    >
      <h2
        id="accounting-control-alerts-title"
        className="text-base font-semibold text-[var(--foreground)]"
      >
        Control observations
      </h2>

      <p className="mt-1 text-sm text-[var(--foreground-muted)]">
        Informational observations from the currently returned records
      </p>

      {notices.length === 0 ? (
        <p className="mt-5 rounded-lg bg-[var(--background-subtle)] p-4 text-sm text-[var(--foreground-secondary)]">
          No observations to display from the current query results.
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {notices.map((notice) => (
            <li
              key={notice.id}
              className={[
                'rounded-lg border p-4',
                toneClasses[notice.tone],
              ].join(' ')}
            >
              <p className="text-sm font-medium text-[var(--foreground)]">
                {notice.title}
              </p>
              <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
                {notice.description}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}