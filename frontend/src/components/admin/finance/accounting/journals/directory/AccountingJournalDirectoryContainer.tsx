'use client';

import { useMemo, useState } from 'react';

import {
  useAdminAccountingJournals,
} from '@/features/admin/finance/accounting/hooks/useAdminAccountingJournals';

import type {
  AdminAccountingJournal,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal.model';

import {
  AccountingJournalDirectory,
} from './AccountingJournalDirectory';

import type {
  AccountingJournalActiveFilter,
} from './AccountingJournalFilterChips';

const PAGE_SIZE = 10;

function matchesSearch(
  journal: AdminAccountingJournal,
  search: string,
): boolean {
  if (!search) return true;

  const normalizedSearch = search.toLowerCase();

  return (
    journal.publicId.toLowerCase().includes(normalizedSearch) ||
    journal.status.toLowerCase().includes(normalizedSearch) ||
    journal.currency.toLowerCase().includes(normalizedSearch) ||
    journal.entries.some((entry) =>
      entry.description?.toLowerCase().includes(normalizedSearch),
    )
  );
}

function matchesDateRange(
  journal: AdminAccountingJournal,
  from: string,
  to: string,
): boolean {
  const createdAt = new Date(journal.createdAt).getTime();

  if (from) {
    const fromTime = new Date(`${from}T00:00:00`).getTime();

    if (createdAt < fromTime) return false;
  }

  if (to) {
    const toTime = new Date(`${to}T23:59:59.999`).getTime();

    if (createdAt > toTime) return false;
  }

  return true;
}

export function AccountingJournalDirectoryContainer() {
  const {
    journals,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useAdminAccountingJournals();

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [page, setPage] = useState(1);

  const filteredJournals = useMemo(() => {
    return journals.filter((journal) => {
      if (status && journal.status !== status) return false;

      if (!matchesSearch(journal, search.trim())) return false;

      return matchesDateRange(journal, from, to);
    });
  }, [journals, search, status, from, to]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredJournals.length / PAGE_SIZE),
  );

  const currentPage = Math.min(page, totalPages);

  const visibleJournals = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;

    return filteredJournals.slice(
      startIndex,
      startIndex + PAGE_SIZE,
    );
  }, [filteredJournals, currentPage]);

  const activeFilters = useMemo<AccountingJournalActiveFilter[]>(() => {
    const filters: AccountingJournalActiveFilter[] = [];

    if (status) {
      filters.push({
        key: 'status',
        label: 'Status',
        value: status,
      });
    }

    if (from) {
      filters.push({
        key: 'from',
        label: 'Created from',
        value: from,
      });
    }

    if (to) {
      filters.push({
        key: 'to',
        label: 'Created to',
        value: to,
      });
    }

    return filters;
  }, [status, from, to]);

  function handleRemoveFilter(
    key: AccountingJournalActiveFilter['key'],
  ) {
    if (key === 'status') setStatus('');
    if (key === 'from') setFrom('');
    if (key === 'to') setTo('');

    setPage(1);
  }

  function handleClearFilters() {
    setStatus('');
    setFrom('');
    setTo('');
    setPage(1);
  }

  function handleSearchChange(value: string) {
    setSearch(value);
    setPage(1);
  }

  function handleStatusChange(value: string) {
    setStatus(value);
    setPage(1);
  }

  function handleFromChange(value: string) {
    setFrom(value);
    setPage(1);
  }

  function handleToChange(value: string) {
    setTo(value);
    setPage(1);
  }

  return (
    <AccountingJournalDirectory
      journals={visibleJournals}
      totalJournals={filteredJournals.length}
      search={search}
      status={status}
      from={from}
      to={to}
      activeFilters={activeFilters}
      page={currentPage}
      totalPages={totalPages}
      pageSize={PAGE_SIZE}
      isLoading={isLoading}
      isError={isError}
      isFetching={isFetching}
      onSearchChange={handleSearchChange}
      onStatusChange={handleStatusChange}
      onFromChange={handleFromChange}
      onToChange={handleToChange}
      onRemoveFilter={handleRemoveFilter}
      onClearFilters={handleClearFilters}
      onPageChange={setPage}
      onRetry={() => void refetch()}
    />
  );
}