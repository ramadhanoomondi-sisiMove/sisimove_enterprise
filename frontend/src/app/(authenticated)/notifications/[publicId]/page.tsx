'use client';

// -----------------------------------------------------------------------------
// SisiMove — Notification Detail Page
// -----------------------------------------------------------------------------
//
// Authenticated route/container for a single notification.
//
// Responsibilities:
// - receive the notification public ID from the route;
// - load the notification through the feature query hook;
// - automatically mark SENT notifications as read when opened;
// - own the mark-as-read mutation;
// - pass notification state and mutation state to NotificationDetail.
//
// Non-responsibilities:
// - notification presentation;
// - notification lifecycle rules;
// - generating notification content;
// - resolving notification reference destinations.
//
// NotificationDetail remains a presentation component.
//
// Read behaviour:
//
//     Notification opened
//           │
//           ▼
//     Notification loaded
//           │
//           ▼
//     Is status SENT?
//           │
//           ├── No  → No mutation
//           │
//           └── Yes → Mark as read
//                        │
//                        ▼
//                  Backend SENT → READ
//                        │
//                        ▼
//                  Update detail cache
//                        │
//                        ▼
//                  Invalidate collection cache
//                        │
//                        ▼
//                  Header unread count refreshes
//
// -----------------------------------------------------------------------------

import {
  use,
  useEffect,
  useRef,
} from 'react';

import {
  NotificationDetail,
} from '@/components/notification/notification-detail/notification-detail';

import {
  useMarkNotificationRead,
  useNotification,
} from '@/features/notification/hooks';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

interface NotificationDetailPageProps {
  params: Promise<{
    publicId: string;
  }>;
}

// -----------------------------------------------------------------------------
// Page
// -----------------------------------------------------------------------------

export default function NotificationDetailPage({
  params,
}: NotificationDetailPageProps) {
  const { publicId } = use(params);

  // ---------------------------------------------------------------------------
  // Notification Query
  // ---------------------------------------------------------------------------

  const {
    data: notification,
    isLoading,
    isError,
  } = useNotification(publicId);

  // ---------------------------------------------------------------------------
  // Mark Notification Read Mutation
  // ---------------------------------------------------------------------------

  const markNotificationRead = useMarkNotificationRead();

  // ---------------------------------------------------------------------------
  // Duplicate Request Protection
  // ---------------------------------------------------------------------------
  //
  // Prevents the same notification from triggering multiple read commands
  // during the lifetime of this page instance.
  //
  // The public ID is tracked so navigation between different notification
  // detail routes remains supported.
  //
  // ---------------------------------------------------------------------------

  const readRequestRef = useRef<string | null>(null);

  // ---------------------------------------------------------------------------
  // Automatically Mark Opened Notification as Read
  // ---------------------------------------------------------------------------
  //
  // A notification is considered opened once its detail has successfully
  // loaded.
  //
  // Only SENT notifications are submitted to the read command.
  //
  // The backend owns the SENT → READ transition.
  //
  // ---------------------------------------------------------------------------

  useEffect(() => {
    if (!notification) {
      return;
    }

    if (notification.status !== 'SENT') {
      return;
    }

    if (markNotificationRead.isPending) {
      return;
    }

    if (readRequestRef.current === notification.publicId) {
      return;
    }

    readRequestRef.current = notification.publicId;

    markNotificationRead.mutate(notification.publicId);
  }, [
    notification,
    markNotificationRead,
  ]);

  // ---------------------------------------------------------------------------
  // Loading
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return (
      <main className="page-container py-6 sm:py-8">
        <div className="mx-auto max-w-3xl">
          <div
            className={[
              'rounded-[var(--radius-lg)]',
              'border',
              'border-[var(--border)]',
              'bg-[var(--surface)]',
              'p-6',
            ].join(' ')}
          >
            <div className="animate-pulse space-y-4">
              <div className="h-5 w-48 rounded bg-[var(--background-subtle)]" />
              <div className="h-4 w-24 rounded bg-[var(--background-subtle)]" />
              <div className="h-20 w-full rounded bg-[var(--background-subtle)]" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  // ---------------------------------------------------------------------------
  // Error
  // ---------------------------------------------------------------------------

  if (isError) {
    return (
      <main className="page-container py-6 sm:py-8">
        <div className="mx-auto max-w-3xl">
          <div
            className={[
              'rounded-[var(--radius-lg)]',
              'border',
              'border-[var(--border)]',
              'bg-[var(--surface)]',
              'p-6',
              'text-center',
            ].join(' ')}
          >
            <h1 className="text-base font-semibold text-[var(--foreground)]">
              Unable to load notification
            </h1>

            <p className="mt-2 text-sm text-[var(--foreground-muted)]">
              Something went wrong while loading this notification.
            </p>
          </div>
        </div>
      </main>
    );
  }

  // ---------------------------------------------------------------------------
  // Not Found
  // ---------------------------------------------------------------------------

  if (!notification) {
    return (
      <main className="page-container py-6 sm:py-8">
        <div className="mx-auto max-w-3xl">
          <div
            className={[
              'rounded-[var(--radius-lg)]',
              'border',
              'border-[var(--border)]',
              'bg-[var(--surface)]',
              'p-6',
              'text-center',
            ].join(' ')}
          >
            <h1 className="text-base font-semibold text-[var(--foreground)]">
              Notification not found
            </h1>

            <p className="mt-2 text-sm text-[var(--foreground-muted)]">
              This notification may no longer be available.
            </p>
          </div>
        </div>
      </main>
    );
  }

  // ---------------------------------------------------------------------------
  // Detail
  // ---------------------------------------------------------------------------

  return (
    <main className="page-container py-6 sm:py-8">
      <div className="mx-auto max-w-3xl">
        <NotificationDetail
          notification={notification}
          onMarkAsRead={undefined}
          markingAsRead={markNotificationRead.isPending}
        />
      </div>
    </main>
  );
}
