'use client';

import { useMemo, useState } from 'react';

import {
  useAdminAccountingPeriods,
  useAdminAccountingPeriodFilters,
} from '@/features/admin/finance/accounting/hooks';

import type {
  AdminAccountingPeriod,
} from '@/features/admin/finance/accounting/models';

import {
  AccountingErrorState,
  AccountingLoadingState,
} from '../../shared';

import {
  AccountingPeriodDirectory,
} from './AccountingPeriodDirectory';

const PAGE_SIZE = 10;

interface AccountingPeriodDirectoryContainerProps {
  readonly onCreatePeriod?: () => void;
}

export function AccountingPeriodDirectoryContainer({
  onCreatePeriod,
}: AccountingPeriodDirectoryContainerProps) {
  const [page, setPage] = useState(1);

  const {
    filters,
    updateFilters,
  } = useAdminAccountingPeriodFilters();

  const {
    periods,
    isLoading,
    isError,
    refetch,
  } = useAdminAccountingPeriods();

  const search = filters.search ?? '';
  const status = filters.statuses?.[0] ?? 'ALL';
  const startsAtOrAfter = filters.startsAtOrAfter ?? '';
  const endsAtOrBefore = filters.endsAtOrBefore ?? '';

  const filteredPeriods = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return periods.filter((period: AdminAccountingPeriod) => {
      const matchesSearch =
        !normalizedSearch ||
        period.name.toLowerCase().includes(normalizedSearch) ||
        period.publicId.toLowerCase().includes(normalizedSearch);

      const matchesStatus =
        status === 'ALL' || period.status === status;

      const matchesStart =
        !startsAtOrAfter ||
        period.startsAt.slice(0, 10) >= startsAtOrAfter;

      const matchesEnd =
        !endsAtOrBefore ||
        period.endsAt.slice(0, 10) <= endsAtOrBefore;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesStart &&
        matchesEnd
      );
    });
  }, [
    periods,
    search,
    status,
    startsAtOrAfter,
    endsAtOrBefore,
  ]);

  const totalItems = filteredPeriods.length;
  const totalPages = Math.ceil(totalItems / PAGE_SIZE);
  const currentPage = Math.min(page, Math.max(totalPages, 1));

  const paginatedPeriods = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;

    return filteredPeriods.slice(
      startIndex,
      startIndex + PAGE_SIZE,
    );
  }, [filteredPeriods, currentPage]);

  const handleSearchChange = (value: string) => {
    updateFilters({ search: value || undefined });
    setPage(1);
  };

  const handleStatusChange = (
    value: 'ALL' | 'OPEN' | 'CLOSED',
  ) => {
    updateFilters({
      statuses: value === 'ALL' ? undefined : [value],
    });
    setPage(1);
  };

  const handleStartsAtOrAfterChange = (value: string) => {
    updateFilters({ startsAtOrAfter: value || undefined });
    setPage(1);
  };

  const handleEndsAtOrBeforeChange = (value: string) => {
    updateFilters({ endsAtOrBefore: value || undefined });
    setPage(1);
  };

  if (isLoading) {
    return (
      <AccountingLoadingState
        rows={6}
        label="Loading accounting periods..."
      />
    );
  }

  if (isError) {
    return (
      <AccountingErrorState
        title="Unable to load accounting periods"
        description="The accounting period directory could not be retrieved."
        retryAction={{
          label: 'Try again',
          onClick: () => void refetch(),
        }}
      />
    );
  }

  return (
    <AccountingPeriodDirectory
      periods={paginatedPeriods}
      totalPeriods={periods.length}
      search={search}
      status={status}
      startsAtOrAfter={startsAtOrAfter}
      endsAtOrBefore={endsAtOrBefore}
      page={currentPage}
      pageSize={PAGE_SIZE}
      totalItems={totalItems}
      totalPages={totalPages}
      hasPreviousPage={currentPage > 1}
      hasNextPage={currentPage < totalPages}
      onCreatePeriod={onCreatePeriod ?? (() => {})}
      onSearchChange={handleSearchChange}
      onStatusChange={handleStatusChange}
      onStartsAtOrAfterChange={handleStartsAtOrAfterChange}
      onEndsAtOrBeforeChange={handleEndsAtOrBeforeChange}
      onPageChange={setPage}
    />
  );
}