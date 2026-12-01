import type { AccountingAccountTreeItem } from './AccountingAccountTreeNode';
import { AccountingAccountTree } from './AccountingAccountTree';
import { AccountingAccountTreeSkeleton } from './AccountingAccountTreeSkeleton';
import { AccountingAccountHierarchyLegend } from './AccountingAccountHierarchyLegend';

export interface AccountingChartOfAccountsProps {
  readonly rootNodes: readonly AccountingAccountTreeItem[];
  readonly isLoading?: boolean;
  readonly isError?: boolean;
  readonly onRetry?: () => void;
}

export function AccountingChartOfAccounts({
  rootNodes,
  isLoading = false,
  isError = false,
  onRetry,
}: AccountingChartOfAccountsProps) {
  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-[var(--foreground)]">
          Chart of Accounts
        </h2>
        <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
          Explore the account hierarchy, classifications and lifecycle
          statuses.
        </p>
      </div>

      <AccountingAccountHierarchyLegend />

      {isError ? (
        <div
          role="alert"
          className="rounded-[var(--radius-lg)] border border-[var(--danger)]/30 bg-[var(--danger-soft)] p-5"
        >
          <p className="font-medium text-[var(--foreground)]">
            Unable to load the account hierarchy
          </p>
          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            The chart of accounts could not be retrieved.
          </p>

          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="mt-3 text-sm font-medium text-[var(--brand)] hover:underline"
            >
              Try again
            </button>
          )}
        </div>
      ) : isLoading ? (
        <AccountingAccountTreeSkeleton />
      ) : (
        <AccountingAccountTree rootNodes={rootNodes} />
      )}
    </section>
  );
}