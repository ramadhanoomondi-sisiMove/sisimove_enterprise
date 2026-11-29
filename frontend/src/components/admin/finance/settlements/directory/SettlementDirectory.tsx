
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Directory
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Fetch the settlement collection.
// - Own search, status and currency filter state.
// - Own client-side pagination state.
// - Coordinate directory loading, error and empty states.
// - Compose the directory presentation components.
//
// Architecture:
// - useAdminSettlementFilters owns filter state.
// - useAdminSettlements owns collection querying, filtering and pagination.
// - Backend collection is currently unpaginated; pagination is client-side.
// - Child components remain presentation-focused.
// -----------------------------------------------------------------------------

import { useState } from 'react';

import {
  useAdminSettlementFilters,
  useAdminSettlements,
} from '@/features/admin/finance/settlements';

import {
  SettlementErrorState,
} from '../shared';

import {
  SettlementInlineAlert,
} from '../feedback';

import {
  SettlementDirectoryHeader,
} from './SettlementDirectoryHeader';

import {
  SettlementSearch,
} from './SettlementSearch';

import {
  SettlementFilters,
} from './SettlementFilters';

import {
  SettlementFilterChips,
} from './SettlementFilterChips';

import {
  SettlementTable,
} from './SettlementTable';

import {
  SettlementTableSkeleton,
} from './SettlementTableSkeleton';

import {
  SettlementPagination,
} from './SettlementPagination';

// -----------------------------------------------------------------------------
// Configuration
// -----------------------------------------------------------------------------

const DEFAULT_PAGE_SIZE = 20;

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

export interface SettlementDirectoryProps {
  readonly className?: string;
  readonly pageSize?: number;
}

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export function SettlementDirectory({
  className,
  pageSize = DEFAULT_PAGE_SIZE,
}: SettlementDirectoryProps) {

  // ---------------------------------------------------------------------------
  // Filter State
  // ---------------------------------------------------------------------------

  const {
    filters,
    setSearch,
    setStatus,
    setCurrency,
    resetFilters,
  } = useAdminSettlementFilters();

  // ---------------------------------------------------------------------------
  // Pagination State
  // ---------------------------------------------------------------------------

  const [currentPage, setCurrentPage] = useState(1);

  // ---------------------------------------------------------------------------
  // Settlement Collection
  // ---------------------------------------------------------------------------

  const {
    settlements,
    allSettlements,
    totalItems,
    totalPages,
    currentPage: resolvedPage,
    isLoading,
    isError,
  } = useAdminSettlements(
    filters,
    {
      page: currentPage,
      pageSize,
    },
  );

  // ---------------------------------------------------------------------------
  // Filter Options
  // ---------------------------------------------------------------------------

  const currencies = Array.from(
    new Set(
      allSettlements.map(
        (settlement) => settlement.currency,
      ),
    ),
  ).sort();

  // ---------------------------------------------------------------------------
  // Filter Handlers
  // ---------------------------------------------------------------------------

  const handleSearchChange = (value: string) => {
    setSearch(value || undefined);
    setCurrentPage(1);
  };

  const handleStatusChange = (
    status: Parameters<typeof setStatus>[0],
  ) => {
    setStatus(status);
    setCurrentPage(1);
  };

  const handleCurrencyChange = (
    currency: string | undefined,
  ) => {
    setCurrency(currency);
    setCurrentPage(1);
  };

  const handleClearAllFilters = () => {
    resetFilters();
    setCurrentPage(1);
  };

  // ---------------------------------------------------------------------------
  // Loading State
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return (
      <section
        aria-label="Settlement directory"
        className={className}
      >
        <SettlementTableSkeleton rows={6} />
      </section>
    );
  }

  // ---------------------------------------------------------------------------
  // Initial Error State
  // ---------------------------------------------------------------------------

  if (isError && allSettlements.length === 0) {
    return (
      <section
        aria-label="Settlement directory"
        className={className}
      >
        <SettlementErrorState />
      </section>
    );
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <section
      aria-label="Settlement directory"
      className={[
        'space-y-5',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >

      {/* Background Refresh Warning */}

      {isError ? (
        <SettlementInlineAlert variant="warning">
          Settlement data could not be refreshed. Showing the
          previously loaded records.
        </SettlementInlineAlert>
      ) : null}

      {/* Directory Header */}

      <SettlementDirectoryHeader
        totalItems={totalItems}
      />

      {/* Search and Filters */}

      <div className="space-y-4 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-4">

        <SettlementSearch
          value={filters.search ?? ''}
          onChange={handleSearchChange}
        />

        <SettlementFilters
          status={filters.status}
          currency={filters.currency}
          currencies={currencies}
          onStatusChange={handleStatusChange}
          onCurrencyChange={handleCurrencyChange}
        />

        <SettlementFilterChips
          filters={filters}
          onClearSearch={() => handleSearchChange('')}
          onClearStatus={() => handleStatusChange(undefined)}
          onClearCurrency={() => handleCurrencyChange(undefined)}
          onClearAll={handleClearAllFilters}
        />

      </div>

      {/* Settlement Records */}

      <SettlementTable
        settlements={settlements}
      />

      {/* Pagination */}

      <SettlementPagination
        currentPage={resolvedPage}
        totalPages={totalPages}
        totalItems={totalItems}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
      />

    </section>
  );
}
