
// -----------------------------------------------------------------------------
// sisiMove — Admin Messaging Message Directory Header
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display the message directory heading.
// - Display the total number of messages.
// - Provide a refresh action.
// - Indicate when the directory is refreshing.
//
// -----------------------------------------------------------------------------

import {
  Button,
} from '@/components/ui';

import {
  RefreshCw,
  MessageSquare,
} from 'lucide-react';

import {
  cn,
} from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface MessagingMessageDirectoryHeaderProps {
  readonly totalItems: number;
  readonly onRefresh: () => void;
  readonly isRefreshing?: boolean;
  readonly className?: string;
}

// =============================================================================
// Messaging Message Directory Header
// =============================================================================

export function MessagingMessageDirectoryHeader({
  totalItems,
  onRefresh,
  isRefreshing = false,
  className,
}: MessagingMessageDirectoryHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between',
        className,
      )}
    >
      {/* Directory Information */}

      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--background-subtle)] text-[var(--foreground-secondary)]">
          <MessageSquare
            size={20}
            aria-hidden="true"
          />
        </div>

        <div className="min-w-0 space-y-1">
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Message Directory
          </h2>

          <p className="text-sm text-[var(--foreground-muted)]">
            {totalItems.toLocaleString()} {totalItems === 1 ? 'message' : 'messages'} available
          </p>
        </div>
      </div>

      {/* Refresh Action */}

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={onRefresh}
        disabled={isRefreshing}
        loading={isRefreshing}
      >
        {!isRefreshing && (
          <RefreshCw
            size={15}
            className="mr-2"
            aria-hidden="true"
          />
        )}

        Refresh
      </Button>
    </div>
  );
}

export default MessagingMessageDirectoryHeader;
