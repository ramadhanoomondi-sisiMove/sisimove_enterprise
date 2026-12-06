
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Identity Table Skeleton
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display a table-shaped loading placeholder.
// - Match the identity directory's seven-column layout.
// - Maintain visual consistency with the actual identity table.
// - Reuse the existing Skeleton primitive.
//
// -----------------------------------------------------------------------------

import {
  Skeleton,
} from '@/components/ui';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface IdentityTableSkeletonProps {
  readonly rows?: number;
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const TABLE_COLUMNS = [
  'publicId',
  'email',
  'phoneNumber',
  'status',
  'roles',
  'created',
  'actions',
] as const;

// -----------------------------------------------------------------------------
// Identity Table Skeleton
// -----------------------------------------------------------------------------

export function IdentityTableSkeleton({
  rows = 6,
  className,
}: IdentityTableSkeletonProps) {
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
      aria-label="Loading identities"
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
                      column === 'actions'
                        ? 'ml-auto h-7 w-16'
                        : column === 'status' ||
                            column === 'roles'
                          ? 'h-6 w-24'
                          : column === 'publicId'
                          ? 'h-4 w-32'
                          : column === 'email'
                          ? 'h-4 w-36'
                          : column === 'phoneNumber'
                          ? 'h-4 w-28'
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
        Loading identity directory information…
      </span>
    </div>
  );
}
