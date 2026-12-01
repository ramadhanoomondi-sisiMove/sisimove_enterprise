import type { AdminAccountingAccount } from '@/features/admin/finance/accounting/models/admin-accounting-account.model';
import { AccountingAccountDirectoryHeader } from './AccountingAccountDirectoryHeader';
import { AccountingAccountSearch } from './AccountingAccountSearch';
import {
  AccountingAccountFilters,
  type AccountingAccountFilterOption,
} from './AccountingAccountFilters';
import {
  AccountingAccountFilterChips,
  type AccountingAccountActiveFilter,
} from './AccountingAccountFilterChips';
import { AccountingAccountTable } from './AccountingAccountTable';
import { AccountingAccountTableSkeleton } from './AccountingAccountTableSkeleton';
import { AccountingAccountPagination } from './AccountingAccountPagination';

export interface AccountingAccountDirectoryProps {
  readonly accounts: readonly AdminAccountingAccount[];
  readonly totalAccounts: number;

  readonly search: string;
  readonly onSearchChange: (value: string) => void;

  readonly type: string;
  readonly status: string;
  readonly rootAccountsOnly: boolean;
  readonly postingAccountsOnly: boolean;

  readonly typeOptions: readonly AccountingAccountFilterOption[];
  readonly statusOptions: readonly AccountingAccountFilterOption[];

  readonly onTypeChange: (value: string) => void;
  readonly onStatusChange: (value: string) => void;
  readonly onRootAccountsOnlyChange: (value: boolean) => void;
  readonly onPostingAccountsOnlyChange: (value: boolean) => void;

  readonly activeFilters: readonly AccountingAccountActiveFilter[];
  readonly onRemoveFilter: (key: string) => void;
  readonly onClearFilters: () => void;

  readonly page: number;
  readonly totalPages: number;
  readonly pageSize: number;
  readonly onPageChange: (page: number) => void;

  readonly isLoading?: boolean;
  readonly isError?: boolean;
  readonly onRetry?: () => void;
  readonly onCreateAccount?: () => void;
}

export function AccountingAccountDirectory({
  accounts,
  totalAccounts,
  search,
  onSearchChange,
  type,
  status,
  rootAccountsOnly,
  postingAccountsOnly,
  typeOptions,
  statusOptions,
  onTypeChange,
  onStatusChange,
  onRootAccountsOnlyChange,
  onPostingAccountsOnlyChange,
  activeFilters,
  onRemoveFilter,
  onClearFilters,
  page,
  totalPages,
  pageSize,
  onPageChange,
  isLoading = false,
  isError = false,
  onRetry,
  onCreateAccount,
}: AccountingAccountDirectoryProps) {
  return (
    <section className="space-y-6">
      <AccountingAccountDirectoryHeader
        totalAccounts={totalAccounts}
        onCreateAccount={onCreateAccount}
      />

      <div className="space-y-4 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-4">
        <AccountingAccountSearch
          value={search}
          onChange={onSearchChange}
          disabled={isLoading}
        />

        <AccountingAccountFilters
          type={type}
          status={status}
          rootAccountsOnly={rootAccountsOnly}
          postingAccountsOnly={postingAccountsOnly}
          typeOptions={typeOptions}
          statusOptions={statusOptions}
          onTypeChange={onTypeChange}
          onStatusChange={onStatusChange}
          onRootAccountsOnlyChange={onRootAccountsOnlyChange}
          onPostingAccountsOnlyChange={onPostingAccountsOnlyChange}
          disabled={isLoading}
        />

        <AccountingAccountFilterChips
          filters={activeFilters}
          onRemove={onRemoveFilter}
          onClearAll={onClearFilters}
        />
      </div>

      {isError ? (
        <div
          role="alert"
          className="rounded-[var(--radius-lg)] border border-[var(--danger)]/30 bg-[var(--danger-soft)] p-5"
        >
          <p className="font-medium text-[var(--foreground)]">
            Unable to load accounting accounts
          </p>
          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            The account directory could not be retrieved.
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
        <AccountingAccountTableSkeleton />
      ) : (
        <>
          <AccountingAccountTable accounts={accounts} />

          <AccountingAccountPagination
            page={page}
            totalPages={totalPages}
            totalItems={totalAccounts}
            pageSize={pageSize}
            onPageChange={onPageChange}
          />
        </>
      )}
    </section>
  );
}