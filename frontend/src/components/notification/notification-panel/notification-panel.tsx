
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Notification Panel
// -----------------------------------------------------------------------------
//
// Authenticated notification centre panel.
//
// Responsibilities:
// - load the authenticated user's notifications;
// - present notification loading, error, empty, and populated states;
// - limit the collection for compact-panel presentation;
// - compose the notification list;
// - provide navigation to the full notification centre.
//
// Non-responsibilities:
// - mutating notification lifecycle state;
// - marking notifications as read;
// - generating notification content;
// - resolving notification reference destinations;
// - fetching notifications through a child component;
// - managing notification delivery state.
//
// Data ownership:
//
//     NotificationPanel
//         └── useNotifications()
//                 └── NotificationList
//
// The panel owns its own notification query because notification data is a
// direct dependency of this component. NotificationList is intentionally
// presentation-only and receives the already-loaded collection.
//
// Responsive presentation:
//
// - panel height is content-driven;
// - one notification receives the full available space;
// - additional notifications extend the collection naturally;
// - compact-panel limits are applied without constraining individual cards.
//
// -----------------------------------------------------------------------------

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
  /**
   * Optional class name applied to the panel container.
   */
  readonly className?: string;

  /**
   * Maximum number of notifications displayed in the compact panel.
   *
   * The panel is intended as an authenticated-shell surface rather than the
   * complete notification centre.
   */
  readonly limit?: number;

  /**
   * Whether to show the link to the complete notification centre.
   */
  readonly showViewAll?: boolean;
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
      <div
        className={cn(
          'flex',
          'min-h-28',
          'items-center',
          'justify-center',
          'px-5',
          'py-10',
        )}
      >
        <Spinner
          size="sm"
          aria-label="Loading notifications"
        />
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
    <div className="w-full px-4 py-5 sm:px-5 sm:py-7">
      <div className="mx-auto max-w-md text-center">
        <div
          className={cn(
            'mx-auto',
            'mb-3',
            'flex',
            'h-10',
            'w-10',
            'items-center',
            'justify-center',
            'rounded-[var(--radius-full)]',
            'bg-[var(--brand-soft)]',
            'text-[var(--brand)]',
          )}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            className="h-5 w-5"
          >
            <path
              d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M10 21h4"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <p className="text-sm font-medium text-[var(--foreground)]">
          No notifications yet
        </p>

        <p className="mt-1 text-sm leading-6 text-[var(--foreground-muted)]">
          Important updates about your journeys and activity will appear here.
        </p>
      </div>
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

  // Always display at least one notification when records exist.
  // This prevents a zero or invalid limit from hiding existing notifications.
  const normalizedLimit = Number.isFinite(limit)
    ? Math.max(1, Math.floor(limit))
    : DEFAULT_LIMIT;

  const visibleNotifications = notifications.slice(
    0,
    normalizedLimit,
  );

  const hasMoreNotifications =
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
      {/* Panel Header */}
      <div
        className={cn(
          'flex',
          'flex-wrap',
          'items-center',
          'justify-between',
          'gap-x-3',
          'gap-y-2',
          'border-b',
          'border-[var(--border)]',
          'px-4',
          'py-3',
          'sm:px-5',
          'sm:py-4',
        )}
      >
        <div className="min-w-0">
          <h2 className="text-sm font-semibold text-[var(--foreground)]">
            Notifications
          </h2>

          <p className="mt-0.5 text-xs text-[var(--foreground-muted)]">
            Your latest updates
          </p>
        </div>

        {showViewAll && (
          <Link
            href={DEFAULT_NOTIFICATIONS_HREF}
            className={cn(
              'shrink-0',
              'rounded-[var(--radius-sm)]',
              'px-2',
              'py-1.5',
              'text-sm',
              'font-medium',
              'text-[var(--brand)]',
              'transition-colors',
              'duration-150',
              'hover:text-[var(--brand-hover)]',
              'focus-visible:outline-2',
              'focus-visible:outline-[var(--brand)]',
              'focus-visible:outline-offset-2',
            )}
          >
            View all
          </Link>
        )}
      </div>

      {/* Notification Collection */}
      {visibleNotifications.length > 0 ? (
        <NotificationList
          notifications={visibleNotifications}
        />
      ) : (
        <NotificationPanelEmpty />
      )}

      {/* Additional Notifications */}
      {showViewAll && hasMoreNotifications && (
        <div
          className={cn(
            'border-t',
            'border-[var(--border)]',
            'px-4',
            'py-3',
            'sm:px-5',
          )}
        >
          <Link
            href={DEFAULT_NOTIFICATIONS_HREF}
            className={cn(
              'flex',
              'min-h-10',
              'w-full',
              'items-center',
              'justify-center',
              'rounded-[var(--radius-md)]',
              'border',
              'border-transparent',
              'px-3',
              'text-sm',
              'font-medium',
              'text-[var(--foreground-secondary)]',
              'transition-colors',
              'duration-150',
              'hover:bg-[var(--background-subtle)]',
              'hover:text-[var(--foreground)]',
              'focus-visible:outline-2',
              'focus-visible:outline-[var(--brand)]',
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
