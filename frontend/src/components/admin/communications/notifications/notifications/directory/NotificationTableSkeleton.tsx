
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Table Skeleton
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Render the notification directory loading state.
// - Match the NotificationTable column structure.
// - Reuse the shared design-system Skeleton component.
// - Preserve the table layout while records are loading.
//
// -----------------------------------------------------------------------------

import {
  Skeleton,
} from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface NotificationTableSkeletonProps {
  readonly rows?: number;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationTableSkeleton({
  rows = 5,
}: NotificationTableSkeletonProps) {
  const rowCount = Math.max(0, Math.floor(rows));

  return (
    <div
      className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]"
      role="status"
      aria-label="Loading notifications"
      aria-busy="true"
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1100px] border-collapse text-left">
          <thead className="border-b border-[var(--border)] bg-[var(--background-subtle)]">
            <tr>
              {[
                'Notification',
                'Content',
                'Recipient',
                'Type',
                'Priority',
                'Status',
                'Deliveries',
                'Created',
                'Actions',
              ].map((heading) => (
                <th
                  key={heading}
                  className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {Array.from({ length: rowCount }, (_, index) => (
              <tr
                key={index}
                className="border-b border-[var(--border-subtle)] last:border-0"
              >
                {/* Notification */}

                <td className="px-4 py-4">
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-36" />
                    <Skeleton className="h-3 w-24" radius="sm" />
                  </div>
                </td>

                {/* Content */}

                <td className="px-4 py-4">
                  <Skeleton className="h-4 w-48" />
                </td>

                {/* Recipient */}

                <td className="px-4 py-4">
                  <Skeleton className="h-4 w-24" />
                </td>

                {/* Type */}

                <td className="px-4 py-4">
                  <Skeleton className="h-6 w-20" radius="full" />
                </td>

                {/* Priority */}

                <td className="px-4 py-4">
                  <Skeleton className="h-6 w-16" radius="full" />
                </td>

                {/* Status */}

                <td className="px-4 py-4">
                  <Skeleton className="h-6 w-20" radius="full" />
                </td>

                {/* Deliveries */}

                <td className="px-4 py-4">
                  <Skeleton className="h-4 w-8" />
                </td>

                {/* Created */}

                <td className="px-4 py-4">
                  <Skeleton className="h-4 w-28" />
                </td>

                {/* Actions */}

                <td className="px-4 py-4">
                  <div className="flex justify-end">
                    <Skeleton className="h-8 w-8" radius="md" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <span className="sr-only">
        Loading notification records. Please wait.
      </span>
    </div>
  );
}

export default NotificationTableSkeleton;
