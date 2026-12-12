
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Preference Table Skeleton
// -----------------------------------------------------------------------------
//
// Responsibilities:
//
// - Render notification preference directory loading rows.
// - Preserve valid table markup while preference records are loading.
// - Reuse the shared design-system Skeleton component.
// - Allow the parent table to control the column count.
// - Provide an accessible loading announcement.
//
// -----------------------------------------------------------------------------

import {
  Skeleton,
} from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface NotificationPreferenceTableSkeletonProps {
  readonly rows?: number;
  readonly columns?: number;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationPreferenceTableSkeleton({
  rows = 5,
  columns = 6,
}: NotificationPreferenceTableSkeletonProps) {
  const rowCount = Number.isFinite(rows)
    ? Math.max(0, Math.floor(rows))
    : 5;

  const columnCount = Number.isFinite(columns)
    ? Math.max(1, Math.floor(columns))
    : 6;

  return (
    <tbody
      aria-busy="true"
      aria-label="Loading notification preferences"
    >
      {Array.from({ length: rowCount }, (_, rowIndex) => (
        <tr
          key={rowIndex}
          className="border-b border-[var(--border-subtle)] last:border-0"
        >
          {Array.from(
            { length: columnCount },
            (_, columnIndex) => (
              <td
                key={columnIndex}
                className="px-4 py-4"
              >
                <Skeleton
                  aria-hidden="true"
                  role="presentation"
                  className={
                    columnIndex === 0
                      ? 'h-4 w-36'
                      : columnIndex === columnCount - 1
                        ? 'h-8 w-8'
                        : 'h-4 w-24'
                  }
                />
              </td>
            ),
          )}
        </tr>
      ))}

      <tr className="sr-only">
        <td colSpan={columnCount}>
          Loading notification preference records. Please wait.
        </td>
      </tr>
    </tbody>
  );
}

export default NotificationPreferenceTableSkeleton;
