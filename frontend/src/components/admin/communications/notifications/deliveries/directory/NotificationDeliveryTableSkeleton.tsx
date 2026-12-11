
'use client';

// -----------------------------------------------------------------------------
// SisiMove — Admin Notification Delivery Table Skeleton
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Render the delivery directory loading state.
// - Match all columns in NotificationDeliveryTable.
// - Preserve table layout while records are loading.
// - Reuse the shared Skeleton component.
//
// -----------------------------------------------------------------------------

import {
  Skeleton,
} from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface NotificationDeliveryTableSkeletonProps {
  readonly rows?: number;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationDeliveryTableSkeleton({
  rows = 5,
}: NotificationDeliveryTableSkeletonProps) {
  const rowCount = Math.max(0, Math.floor(rows));

  return (
    <div
      className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]"
      role="status"
      aria-label="Loading notification deliveries"
      aria-busy="true"
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1400px] border-collapse text-left">
          <thead className="border-b border-[var(--border)] bg-[var(--background-subtle)]">
            <tr>
              {[
                'Delivery',
                'Notification',
                'Recipient',
                'Channel',
                'Status',
                'Provider Reference',
                'Sent',
                'Delivered',
                'Failure Reason',
                'Created',
                'Actions',
              ].map((heading) => (
                <th
                  key={heading}
                  scope="col"
                  className="whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]"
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
                {/* Delivery */}

                <td className="px-4 py-4">
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-3 w-28" />
                  </div>
                </td>

                {/* Notification */}

                <td className="px-4 py-4">
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-36" />
                    <Skeleton className="h-3 w-28" />
                  </div>
                </td>

                {/* Recipient */}

                <td className="px-4 py-4">
                  <Skeleton className="h-3 w-28" />
                </td>

                {/* Channel */}

                <td className="px-4 py-4">
                  <Skeleton className="h-6 w-16" radius="full" />
                </td>

                {/* Status */}

                <td className="px-4 py-4">
                  <Skeleton className="h-6 w-20" radius="full" />
                </td>

                {/* Provider Reference */}

                <td className="px-4 py-4">
                  <Skeleton className="h-4 w-28" />
                </td>

                {/* Sent */}

                <td className="px-4 py-4">
                  <Skeleton className="h-4 w-24" />
                </td>

                {/* Delivered */}

                <td className="px-4 py-4">
                  <Skeleton className="h-4 w-24" />
                </td>

                {/* Failure Reason */}

                <td className="px-4 py-4">
                  <Skeleton className="h-4 w-32" />
                </td>

                {/* Created */}

                <td className="px-4 py-4">
                  <Skeleton className="h-4 w-24" />
                </td>

                {/* Actions */}

                <td className="px-4 py-4">
                  <Skeleton className="h-8 w-20 rounded-lg" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <span className="sr-only">
        Loading notification delivery records. Please wait.
      </span>
    </div>
  );
}

export default NotificationDeliveryTableSkeleton;
