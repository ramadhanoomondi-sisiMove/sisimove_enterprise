
'use client';

import { useMemo, useState } from 'react';

import {
  ADMIN_DISBURSEMENT_SORT_FIELD,
  type AdminDisbursementFilters,
  type AdminDisbursementQuery,
} from '@/features/admin/finance/disbursements';

import { useAdminDisbursements } from '@/features/admin/finance/disbursements';

import {
  DisbursementEmptyState,
  DisbursementErrorState,
  DisbursementLoadingState,
} from '../shared';

import { DisbursementDirectoryHeader } from './DisbursementDirectoryHeader';
import { DisbursementSearch } from './DisbursementSearch';
import { DisbursementFilters as DisbursementFiltersPanel } from './DisbursementFilters';
import { DisbursementFilterChips } from './DisbursementFilterChips';
import { DisbursementTable } from './DisbursementTable';
import { DisbursementPagination } from './DisbursementPagination';

const DEFAULT_PAGE_SIZE = 20;

const INITIAL_FILTERS: AdminDisbursementFilters = {
  search: '',
  statuses: [],
  destinationTypes: [],
  requestedFrom: undefined,
  requestedTo: undefined,
};

export function DisbursementDirectory() {
  const [filters, setFilters] =
    useState<AdminDisbursementFilters>(INITIAL_FILTERS);

  const [currentPage, setCurrentPage] = useState(1);

  // Only backend-supported filters belong in the API query.
  const query = useMemo<AdminDisbursementQuery>(
    () => ({
      statuses: filters.statuses?.length ? filters.statuses : undefined,
      requestedFrom: filters.requestedFrom || undefined,
      requestedTo: filters.requestedTo || undefined,
      skip: (currentPage - 1) * DEFAULT_PAGE_SIZE,
      take: DEFAULT_PAGE_SIZE,
      sortBy: ADMIN_DISBURSEMENT_SORT_FIELD.REQUESTED_AT,
      sortDirection: 'desc',
    }),
    [
      filters.statuses,
      filters.requestedFrom,
      filters.requestedTo,
      currentPage,
    ],
  );

  const {
    disbursements,
    totalItems,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useAdminDisbursements(query);

  // Search and destination-type filtering are page-local.
  const visibleDisbursements = useMemo(() => {
    const normalizedSearch = filters.search?.trim().toLowerCase() ?? '';

    return disbursements.filter((disbursement) => {
      const matchesDestination =
        !filters.destinationTypes?.length ||
        filters.destinationTypes.includes(disbursement.destination.type);

      const searchableValues = [
        disbursement.publicId,
        disbursement.sourceAccountPublicId,
        disbursement.withdrawalPublicId,
        disbursement.referenceType,
        disbursement.referencePublicId,
        disbursement.transactionPublicId,
        disbursement.destination.value,
        disbursement.destination.type,
        disbursement.status,
        String(disbursement.amount),
        disbursement.currency,
      ];

      const matchesSearch =
        !normalizedSearch ||
        searchableValues.some((value) =>
          value?.toLowerCase().includes(normalizedSearch),
        );

      return matchesDestination && matchesSearch;
    });
  }, [disbursements, filters.destinationTypes, filters.search]);

  const totalPages = Math.max(
    1,
    Math.ceil(totalItems / DEFAULT_PAGE_SIZE),
  );

  // Keep the displayed page within the backend-reported page range.
  const effectivePage = Math.min(currentPage, totalPages);

  const updateFilters = (nextFilters: AdminDisbursementFilters) => {
    setFilters(nextFilters);
    setCurrentPage(1);
  };

  const updateSearch = (search: string) => {
    updateFilters({ ...filters, search });
  };

  const clearFilters = () => {
    setFilters(INITIAL_FILTERS);
    setCurrentPage(1);
  };

  const hasActiveFilters = Boolean(
    filters.search?.trim() ||
      filters.statuses?.length ||
      filters.destinationTypes?.length ||
      filters.requestedFrom ||
      filters.requestedTo,
  );

  return (
    <section className="space-y-6">
      <DisbursementDirectoryHeader totalItems={totalItems} />

      <div className="flex flex-col gap-4">
        <DisbursementSearch
          value={filters.search ?? ''}
          onChange={updateSearch}
        />

        <DisbursementFiltersPanel
          filters={filters}
          onChange={updateFilters}
          onClear={clearFilters}
        />
      </div>

      {hasActiveFilters && (
        <DisbursementFilterChips
          filters={filters}
          onChange={updateFilters}
          onClear={clearFilters}
        />
      )}

      {isError ? (
        <DisbursementErrorState
          description="Unable to retrieve financial disbursements. Please try again."
          onRetry={() => void refetch()}
          isRetrying={isFetching}
        />
      ) : isLoading ? (
        <DisbursementLoadingState />
      ) : totalItems === 0 ? (
        <DisbursementEmptyState
          hasFilters={hasActiveFilters}
          onClearFilters={clearFilters}
        />
      ) : visibleDisbursements.length === 0 ? (
        <DisbursementEmptyState
          hasFilters
          onClearFilters={clearFilters}
        />
      ) : (
        <>
          <DisbursementTable
            disbursements={visibleDisbursements}
            isFetching={isFetching}
          />

          <DisbursementPagination
            currentPage={effectivePage}
            totalPages={totalPages}
            pageSize={DEFAULT_PAGE_SIZE}
            totalItems={totalItems}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </section>
  );
}
