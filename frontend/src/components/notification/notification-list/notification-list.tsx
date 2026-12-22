
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Notification List
// -----------------------------------------------------------------------------
//
// Presentation boundary for an authenticated notification collection.
//
// Responsibilities:
// - render the supplied notification collection;
// - render the empty state when the collection contains no notifications;
// - delegate individual notification rendering to NotificationItem;
// - provide a responsive, vertically scrollable collection layout.
//
// Non-responsibilities:
// - notification fetching;
// - notification mutations;
// - notification content generation;
// - notification routing decisions;
// - authorization;
// - notification lifecycle decisions.
//
// Data ownership:
//
//     Parent component
//         └── notifications
//               └── NotificationList
//
// The parent owns notification data. This component deliberately does not
// execute a notification query, allowing compact surfaces such as
// NotificationPanel to control their own result set and pagination/limit.
//
// Scrolling:
//
// - the collection scrolls vertically when its content exceeds its height;
// - the parent can override the maximum height using className;
// - the scrollbar remains inside the notification list;
// - horizontal overflow is prevented.
//
// -----------------------------------------------------------------------------

import type { HTMLAttributes } from 'react';

import type { Notification } from '@/features/notification/models';
import { cn } from '@/foundation/utils';

import { NotificationEmptyState } from '../notification-empty';
import { NotificationItem } from '../notification-item';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

export interface NotificationListProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /**
   * Notifications to render.
   *
   * The parent owns loading, error, filtering, limiting, and fetching.
   */
  readonly notifications: Notification[];
}

// -----------------------------------------------------------------------------
// Notification Collection
// -----------------------------------------------------------------------------

function NotificationCollection({
  notifications,
}: {
  readonly notifications: Notification[];
}) {
  if (notifications.length === 0) {
    return <NotificationEmptyState />;
  }

  return (
    <div
      className={cn(
        'w-full',
        'min-w-0',
        'divide-y',
        'divide-[var(--border-subtle)]',
      )}
    >
      {notifications.map((notification) => (
        <NotificationItem
          key={notification.publicId}
          notification={notification}
          className="w-full min-w-0"
        />
      ))}
    </div>
  );
}

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export function NotificationList({
  notifications,
  className,
  ...props
}: NotificationListProps) {
  return (
    <div
      {...props}
      className={cn(
        'relative',
        'w-full',
        'min-w-0',
        'max-h-[calc(100vh-12rem)]',
        'overflow-x-hidden',
        'overflow-y-auto',
        'overscroll-contain',
        'scrollbar-thin',
        'scrollbar-thumb-[var(--border)]',
        'scrollbar-track-transparent',
        className,
      )}
    >
      <NotificationCollection notifications={notifications} />
    </div>
  );
}
