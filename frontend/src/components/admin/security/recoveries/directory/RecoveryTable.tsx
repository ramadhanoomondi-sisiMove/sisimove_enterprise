
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Recovery Table
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display recovery records in a structured table.
// - Delegate individual row rendering to RecoveryTableRow.
// - Provide horizontal scrolling for smaller screens.
// - Keep the table presentational.
//
// -----------------------------------------------------------------------------

import type {
  AdminRecovery,
} from '@/features/admin/security/recoveries/models';

import {
  cn,
} from '@/foundation/utils/cn';

import {
  RecoveryTableRow,
} from './RecoveryTableRow';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface RecoveryTableProps {
  readonly recoveries: readonly AdminRecovery[];
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Recovery Table
// -----------------------------------------------------------------------------

export function RecoveryTable({
  recoveries,
  className,
}: RecoveryTableProps) {
  if (recoveries.length === 0) {
    return null;
  }

  return (
    <div
      className={cn(
        'overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--border)]',
        className,
      )}
      role="region"
      aria-label="Recovery directory table"
      tabIndex={0}
    >
      <table className="w-full min-w-[1050px] border-collapse text-left">

        {/* Table Header */}

        <thead className="bg-[var(--background-muted)]">
          <tr className="border-b border-[var(--border)]">

            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold text-[var(--foreground-secondary)]"
            >
              Recovery
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold text-[var(--foreground-secondary)]"
            >
              Identity reference
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold text-[var(--foreground-secondary)]"
            >
              Type
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold text-[var(--foreground-secondary)]"
            >
              Status
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold text-[var(--foreground-secondary)]"
            >
              Usability
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold text-[var(--foreground-secondary)]"
            >
              Expiry
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold text-[var(--foreground-secondary)]"
            >
              Requested
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-right text-xs font-semibold text-[var(--foreground-secondary)]"
            >
              Details
            </th>

          </tr>
        </thead>

        {/* Table Body */}

        <tbody className="divide-y divide-[var(--border)]">
          {recoveries.map((recovery) => (
            <RecoveryTableRow
              key={recovery.publicId}
              recovery={recovery}
            />
          ))}
        </tbody>

      </table>
    </div>
  );
}
