
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Table
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Render the settlement directory table.
// - Delegate individual records to SettlementTableRow.
// - Display an empty state when no records match the filters.
//
// Architecture:
// - Receives an already filtered and paginated collection.
// - Does not fetch, filter, sort or paginate records.
// -----------------------------------------------------------------------------

import type {
  AdminSettlement,
} from '@/features/admin/finance/settlements';

import {
  SettlementEmptyState,
} from '../shared';

import {
  SettlementTableRow,
} from './SettlementTableRow';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

export interface SettlementTableProps {
  readonly settlements: readonly AdminSettlement[];
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Table Styling
// -----------------------------------------------------------------------------

const headerClassName = [
  'px-4 py-3 text-xs font-semibold uppercase tracking-wide',
  'text-[var(--foreground-muted)]',
].join(' ');

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export function SettlementTable({
  settlements,
  className,
}: SettlementTableProps) {
  if (settlements.length === 0) {
    return (
      <SettlementEmptyState
        title="No settlements found"
        description="Try changing your search or filters to find settlement records."
      />
    );
  }

  return (
    <div
      className={[
        'overflow-x-auto rounded-[var(--radius-lg)]',
        'border border-[var(--border)]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <table className="w-full min-w-[900px] border-collapse text-left">

        {/* Table Header */}

        <thead className="border-b border-[var(--border)] bg-[var(--surface-muted)]">
          <tr>
            <th scope="col" className={headerClassName}>
              Settlement
            </th>

            <th scope="col" className={headerClassName}>
              Status
            </th>

            <th
              scope="col"
              className={`${headerClassName} text-right`}
            >
              Total amount
            </th>

            <th
              scope="col"
              className={`${headerClassName} text-right`}
            >
              Items
            </th>

            <th
              scope="col"
              className={`${headerClassName} text-right`}
            >
              Allocated
            </th>

            <th scope="col" className={headerClassName}>
              Last updated
            </th>
          </tr>
        </thead>

        {/* Table Body */}

        <tbody className="divide-y divide-[var(--border-subtle)]">
          {settlements.map((settlement) => (
            <SettlementTableRow
              key={settlement.publicId}
              settlement={settlement}
            />
          ))}
        </tbody>

      </table>
    </div>
  );
}
