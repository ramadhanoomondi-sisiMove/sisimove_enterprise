
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Recovery Table Skeleton
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display a table-shaped loading placeholder.
// - Match the recovery directory's eight-column layout.
// - Maintain visual consistency with the actual recovery table.
// - Reuse the existing Skeleton primitive.
//
// -----------------------------------------------------------------------------

import {
  Skeleton,
} from '@/components/ui';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface RecoveryTableSkeletonProps {
  readonly rows?: number;
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const TABLE_COLUMNS = [
  'recovery',
  'identity',
  'type',
  'status',
  'usability',
  'expiry',
  'requested',
  'details',
] as const;

// -----------------------------------------------------------------------------
// Recovery Table Skeleton
// -----------------------------------------------------------------------------

export function RecoveryTableSkeleton({
  rows = 5,
  className,
}: RecoveryTableSkeletonProps) {
  const safeRows = Math.max(1, Math.min(Math.floor(rows), 20));

  return (
    <div
      className={[
        'overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--border)]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      role="status"
      aria-label="Loading recovery records"
      aria-busy="true"
    >
      <table className="w-full min-w-[1050px] border-collapse text-left">

        {/* Header */}

        <thead className="bg-[var(--background-muted)]">
          <tr className="border-b border-[var(--border)]">
            {TABLE_COLUMNS.map((column) => (
              <th
                key={column}
                scope="col"
                className="px-4 py-3"
              >
                <Skeleton
                  className="h-3 w-20"
                  radius="sm"
                />
              </th>
            ))}
          </tr>
        </thead>

        {/* Loading Rows */}

        <tbody className="divide-y divide-[var(--border)]">
          {Array.from({ length: safeRows }, (_, index) => (
            <tr key={index}>
              {TABLE_COLUMNS.map((column) => (
                <td
                  key={column}
                  className="px-4 py-4"
                >
                  <Skeleton
                    className={
                      column === 'details'
                        ? 'ml-auto h-7 w-16'
                        : column === 'status' ||
                            column === 'type' ||
                            column === 'usability'
                          ? 'h-6 w-24'
                          : column === 'recovery' ||
                              column === 'identity'
                            ? 'h-4 w-32'
                            : 'h-4 w-24'
                    }
                    radius="sm"
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>

      </table>

      <span className="sr-only">
        Loading recovery directory information…
      </span>
    </div>
  );
}
