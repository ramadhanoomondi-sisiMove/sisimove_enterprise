
'use client';

import Link from 'next/link';

import {
  Card,
  Spinner,
} from '@/components/ui';

import { useNotifications } from '@/features/notification/hooks';

import { NotificationList } from '../notification-list';

import { cn } from '@/foundation/utils';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface NotificationPanelProps {
  readonly className?: string;
  readonly limit?: number;
  readonly showViewAll?: boolean;

  /**
   * When true, displays the complete notification collection.
   *
   * Intended for the full notification centre.
   */
  readonly unlimited?: boolean;
}

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const DEFAULT_LIMIT = 5;
const DEFAULT_NOTIFICATIONS_HREF = '/notifications';

// -----------------------------------------------------------------------------
// Loading State
// -----------------------------------------------------------------------------

function NotificationPanelLoading() {
  return (
    <Card
      variant="default"
      padding="none"
      className="w-full overflow-hidden"
    >
      <div className="flex min-h-28 items-center justify-center px-5 py-10">
        <Spinner size="sm" aria-label="Loading notifications" />
      </div>
    </Card>
  );
}

// -----------------------------------------------------------------------------
// Error State
// -----------------------------------------------------------------------------

function NotificationPanelError() {
  return (
    <Card
      variant="default"
      padding="md"
      className="w-full overflow-hidden"
    >
      <div className="space-y-1">
        <p className="text-sm font-medium text-[var(--foreground)]">
          Notifications are unavailable
        </p>

        <p className="text-sm text-[var(--foreground-muted)]">
          We could not load your notifications right now.
        </p>
      </div>
    </Card>
  );
}

// -----------------------------------------------------------------------------
// Empty State
// -----------------------------------------------------------------------------

function NotificationPanelEmpty() {
  return (
    <div className="w-full px-4 py-5 text-center sm:px-5 sm:py-7">
      <p className="text-sm font-medium text-[var(--foreground)]">
        No notifications yet
      </p>

      <p className="mt-1 text-sm leading-6 text-[var(--foreground-muted)]">
        Important updates about your journeys and activity will appear here.
      </p>
    </div>
  );
}

// -----------------------------------------------------------------------------
// Notification Panel
// -----------------------------------------------------------------------------

export function NotificationPanel({
  className,
  limit = DEFAULT_LIMIT,
  showViewAll = true,
  unlimited = false,
}: NotificationPanelProps) {
  const {
    data: notifications = [],
    isLoading,
    isError,
  } = useNotifications();

  if (isLoading) {
    return (
      <div className={cn('w-full min-w-0', className)}>
        <NotificationPanelLoading />
      </div>
    );
  }

  if (isError) {
    return (
      <div className={cn('w-full min-w-0', className)}>
        <NotificationPanelError />
      </div>
    );
  }

  const normalizedLimit = Number.isFinite(limit)
    ? Math.max(1, Math.floor(limit))
    : DEFAULT_LIMIT;

  const visibleNotifications = unlimited
    ? notifications
    : notifications.slice(0, normalizedLimit);

  const hasMoreNotifications =
    !unlimited &&
    notifications.length > visibleNotifications.length;

  return (
    <Card
      variant="default"
      padding="none"
      className={cn(
        'w-full',
        'min-w-0',
        'overflow-hidden',
        className,
      )}
    >
      <div
        className={cn(
          'flex flex-wrap items-center justify-between gap-x-3 gap-y-2',
          'border-b border-[var(--border)]',
          'px-4 py-3 sm:px-5 sm:py-4',
        )}
      >
        <div className="min-w-0">
          <h2 className="text-sm font-semibold text-[var(--foreground)]">
            Notifications
          </h2>

          <p className="mt-0.5 text-xs text-[var(--foreground-muted)]">
            {unlimited ? 'All your notifications' : 'Your latest updates'}
          </p>
        </div>

        {showViewAll && !unlimited && (
          <Link
            href={DEFAULT_NOTIFICATIONS_HREF}
            className={cn(
              'shrink-0 rounded-[var(--radius-sm)] px-2 py-1.5',
              'text-sm font-medium text-[var(--brand)]',
              'transition-colors duration-150',
              'hover:text-[var(--brand-hover)]',
              'focus-visible:outline-2 focus-visible:outline-[var(--brand)]',
              'focus-visible:outline-offset-2',
            )}
          >
            View all
          </Link>
        )}
      </div>

      {visibleNotifications.length > 0 ? (
        <NotificationList
          notifications={visibleNotifications}
          className={unlimited ? 'max-h-[calc(100vh-14rem)]' : 'max-h-96'}
        />
      ) : (
        <NotificationPanelEmpty />
      )}

      {showViewAll && hasMoreNotifications && (
        <div className="border-t border-[var(--border)] px-4 py-3 sm:px-5">
          <Link
            href={DEFAULT_NOTIFICATIONS_HREF}
            className={cn(
              'flex min-h-10 w-full items-center justify-center',
              'rounded-[var(--radius-md)] px-3',
              'text-sm font-medium text-[var(--foreground-secondary)]',
              'transition-colors duration-150',
              'hover:bg-[var(--background-subtle)]',
              'hover:text-[var(--foreground)]',
              'focus-visible:outline-2 focus-visible:outline-[var(--brand)]',
              'focus-visible:outline-offset-2',
            )}
          >
            View all notifications
          </Link>
        </div>
      )}
    </Card>
  );
}
