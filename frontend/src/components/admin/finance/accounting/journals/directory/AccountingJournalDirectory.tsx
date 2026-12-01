import type {
  AdminAccountingJournal,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal.model';

import {
  AccountingErrorState,
} from '../../shared';

import {
  AccountingJournalActiveFilter,
} from './AccountingJournalFilterChips';

import { AccountingJournalDirectoryHeader } from './AccountingJournalDirectoryHeader';
import { AccountingJournalSearch } from './AccountingJournalSearch';
import { AccountingJournalFilters } from './AccountingJournalFilters';
import { AccountingJournalFilterChips } from './AccountingJournalFilterChips';
import { AccountingJournalTable } from './AccountingJournalTable';
import { AccountingJournalTableSkeleton } from './AccountingJournalTableSkeleton';
import { AccountingJournalPagination } from './AccountingJournalPagination';

interface Props {
  readonly journals: readonly AdminAccountingJournal[];
  readonly totalJournals: number;

  readonly search: string;
  readonly status: string;
  readonly from: string;
  readonly to: string;

  readonly activeFilters: readonly AccountingJournalActiveFilter[];

  readonly page: number;
  readonly totalPages: number;
  readonly pageSize: number;

  readonly isLoading: boolean;
  readonly isError: boolean;
  readonly isFetching?: boolean;

  readonly onSearchChange: (value: string) => void;
  readonly onStatusChange: (value: string) => void;
  readonly onFromChange: (value: string) => void;
  readonly onToChange: (value: string) => void;
  readonly onRemoveFilter: (
    key: AccountingJournalActiveFilter['key'],
  ) => void;
  readonly onClearFilters: () => void;
  readonly onPageChange: (page: number) => void;
  readonly onRetry: () => void;
  readonly onCreateJournal?: () => void;
}

export function AccountingJournalDirectory({
  journals,
  totalJournals,
  search,
  status,
  from,
  to,
  activeFilters,
  page,
  totalPages,
  pageSize,
  isLoading,
  isError,
  isFetching = false,
  onSearchChange,
  onStatusChange,
  onFromChange,
  onToChange,
  onRemoveFilter,
  onClearFilters,
  onPageChange,
  onRetry,
  onCreateJournal,
}: Props) {
  return (
    <div className="space-y-6">
      <AccountingJournalDirectoryHeader
        totalJournals={totalJournals}
        onCreateJournal={onCreateJournal}
      />

      <div className="space-y-4">
        <AccountingJournalSearch
          value={search}
          onChange={onSearchChange}
          disabled={isLoading}
        />

        <AccountingJournalFilters
          status={status}
          from={from}
          to={to}
          onStatusChange={onStatusChange}
          onFromChange={onFromChange}
          onToChange={onToChange}
          disabled={isLoading}
        />

        <AccountingJournalFilterChips
          filters={activeFilters}
          onRemove={onRemoveFilter}
          onClearAll={onClearFilters}
        />
      </div>

      {isLoading ? (
        <AccountingJournalTableSkeleton />
      ) : isError ? (
        <AccountingErrorState
          title="Unable to load accounting journals"
          description="There was a problem retrieving the journal records. Please try again."
          retryAction={{
            label: 'Try again',
            onClick: onRetry,
          }}
        />
      ) : (
        <>
          {isFetching && (
            <p className="text-xs text-[var(--foreground-secondary)]">
              Refreshing journals…
            </p>
          )}

          <AccountingJournalTable journals={journals} />

          <AccountingJournalPagination
            page={page}
            totalPages={totalPages}
            totalItems={totalJournals}
            pageSize={pageSize}
            onPageChange={onPageChange}
          />
        </>
      )}
    </div>
  );
}