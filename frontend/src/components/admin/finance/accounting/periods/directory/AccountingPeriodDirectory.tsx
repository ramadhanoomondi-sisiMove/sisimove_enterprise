import type { AdminAccountingPeriod } from '@/features/admin/finance/accounting/models';

import {
  AccountingPeriodFilters,
  type AccountingPeriodStatusFilter,
} from './AccountingPeriodFilters';
import { AccountingPeriodDirectoryHeader } from './AccountingPeriodDirectoryHeader';
import { AccountingPeriodPagination } from './AccountingPeriodPagination';
import { AccountingPeriodSearch } from './AccountingPeriodSearch';
import { AccountingPeriodTable } from './AccountingPeriodTable';

export interface AccountingPeriodDirectoryProps {
  readonly periods: readonly AdminAccountingPeriod[];
  readonly totalPeriods: number;
  readonly search: string;
  readonly status: AccountingPeriodStatusFilter;
  readonly startsAtOrAfter: string;
  readonly endsAtOrBefore: string;
  readonly page: number;
  readonly pageSize: number;
  readonly totalItems: number;
  readonly totalPages: number;
  readonly hasPreviousPage: boolean;
  readonly hasNextPage: boolean;
  readonly onCreatePeriod: () => void;
  readonly onSearchChange: (value: string) => void;
  readonly onStatusChange: (value: AccountingPeriodStatusFilter) => void;
  readonly onStartsAtOrAfterChange: (value: string) => void;
  readonly onEndsAtOrBeforeChange: (value: string) => void;
  readonly onPageChange: (page: number) => void;
}

export function AccountingPeriodDirectory({
  periods,
  totalPeriods,
  search,
  status,
  startsAtOrAfter,
  endsAtOrBefore,
  page,
  pageSize,
  totalItems,
  totalPages,
  hasPreviousPage,
  hasNextPage,
  onCreatePeriod,
  onSearchChange,
  onStatusChange,
  onStartsAtOrAfterChange,
  onEndsAtOrBeforeChange,
  onPageChange,
}: AccountingPeriodDirectoryProps) {
  return (
    <div className="space-y-6">
      <AccountingPeriodDirectoryHeader
        totalPeriods={totalPeriods}
        onCreatePeriod={onCreatePeriod}
      />

      <div className="space-y-4">
        <AccountingPeriodSearch
          value={search}
          onChange={onSearchChange}
        />

        <AccountingPeriodFilters
          status={status}
          startsAtOrAfter={startsAtOrAfter}
          endsAtOrBefore={endsAtOrBefore}
          onStatusChange={onStatusChange}
          onStartsAtOrAfterChange={onStartsAtOrAfterChange}
          onEndsAtOrBeforeChange={onEndsAtOrBeforeChange}
        />
      </div>

      <AccountingPeriodTable periods={periods} />

      <AccountingPeriodPagination
        page={page}
        pageSize={pageSize}
        totalItems={totalItems}
        totalPages={totalPages}
        hasPreviousPage={hasPreviousPage}
        hasNextPage={hasNextPage}
        onPageChange={onPageChange}
      />
    </div>
  );
}