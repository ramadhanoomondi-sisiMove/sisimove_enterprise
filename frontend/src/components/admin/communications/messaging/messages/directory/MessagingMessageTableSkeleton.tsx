
// -----------------------------------------------------------------------------
// sisiMove — Admin Messaging Message Table Skeleton
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display placeholder rows while messages are loading.
// - Preserve the message directory table structure.
// - Prevent layout shifts during loading.
//
// -----------------------------------------------------------------------------

import {
  Skeleton,
} from '@/components/ui';

import {
  cn,
} from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface MessagingMessageTableSkeletonProps {
  readonly rows?: number;
  readonly className?: string;
}

// =============================================================================
// Messaging Message Table Skeleton
// =============================================================================

export function MessagingMessageTableSkeleton({
  rows = 5,
  className,
}: MessagingMessageTableSkeletonProps) {
  const safeRows = Math.max(
    1,
    Math.min(Math.floor(rows), 10),
  );

  return (
    <div
      className={cn(
        'overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)]',
        className,
      )}
      role="status"
      aria-label="Loading messaging messages"
      aria-busy="true"
    >
      <table className="w-full min-w-[1100px] border-collapse text-left">
        <thead className="bg-[var(--background-subtle)]">
          <tr>
            {[
              'Message ID',
              'Content',
              'Conversation',
              'Sender',
              'Type',
              'Status',
              'Sent at',
              'Actions',
            ].map((heading) => (
              <th
                key={heading}
                scope="col"
                className="px-4 py-3"
              >
                <Skeleton className="h-3 w-20" />
                <span className="sr-only">{heading}</span>
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-[var(--border-subtle)]">
          {Array.from({ length: safeRows }, (_, index) => (
            <tr key={index}>
              {/* Message ID */}

              <td className="px-4 py-5">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-3 w-32" />
                </div>
              </td>

              {/* Content */}

              <td className="px-4 py-5">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-3 w-24" />
                </div>
              </td>

              {/* Conversation */}

              <td className="px-4 py-5">
                <Skeleton className="h-4 w-28" />
              </td>

              {/* Sender */}

              <td className="px-4 py-5">
                <Skeleton className="h-4 w-28" />
              </td>

              {/* Type */}

              <td className="px-4 py-5">
                <Skeleton className="h-6 w-16 rounded-full" />
              </td>

              {/* Status */}

              <td className="px-4 py-5">
                <Skeleton className="h-6 w-20 rounded-full" />
              </td>

              {/* Sent Date */}

              <td className="px-4 py-5">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-3 w-16" />
                </div>
              </td>

              {/* Actions */}

              <td className="px-4 py-5 text-right">
                <Skeleton className="ml-auto h-8 w-20 rounded-lg" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <span className="sr-only">
        Loading messaging messages. Please wait.
      </span>
    </div>
  );
}

export default MessagingMessageTableSkeleton;
