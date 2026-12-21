
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Query Hook
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - retrieve one Admin Notification by its public identifier;
// - expose query loading and error state;
// - automatically mark a notification as READ when its detail is viewed.
//
// Read lifecycle rule:
//
//     SENT -> READ
//
// Only SENT notifications are automatically marked as READ.
//
// PENDING, READ, FAILED and CANCELLED notifications are not modified.
//
// The existing Admin Notification operation is reused for the mutation.
// -----------------------------------------------------------------------------

import {
  useEffect,
  useRef,
} from 'react';

import {
  useQuery,
} from '@tanstack/react-query';

import {
  adminNotificationsApiFacade,
} from '../api';

import {
  AdminNotificationStatus,
} from '../models';

import {
  adminNotificationKeys,
} from './useAdminNotifications';

import {
  useAdminNotificationOperations,
} from './useAdminNotificationOperations';

// -----------------------------------------------------------------------------
// Query Hook
// -----------------------------------------------------------------------------

export function useAdminNotification(
  notificationPublicId: string | undefined,
) {
  // ---------------------------------------------------------------------------
  // Notification Identifier
  // ---------------------------------------------------------------------------

  const publicId =
    notificationPublicId?.trim() ?? '';

  // ---------------------------------------------------------------------------
  // Notification Detail Query
  // ---------------------------------------------------------------------------

  const query = useQuery({
    queryKey: publicId
      ? adminNotificationKeys.detail(publicId)
      : [
          ...adminNotificationKeys.details(),
          'missing-public-id',
        ],

    queryFn: async () => {
      const notification =
        await adminNotificationsApiFacade.notifications.getByPublicId(
          publicId,
        );

      if (!notification) {
        throw new Error(
          `Notification "${publicId}" was not found.`,
        );
      }

      return notification;
    },

    enabled: publicId.length > 0,
  });

  // ---------------------------------------------------------------------------
  // Notification Operations
  // ---------------------------------------------------------------------------

  const {
    markAsRead: {
      mutate: markNotificationAsRead,
    },
  } = useAdminNotificationOperations();

  // ---------------------------------------------------------------------------
  // Read Mutation Tracking
  // ---------------------------------------------------------------------------

  // Prevent duplicate mark-as-read requests during rerenders and query
  // invalidations while this detail component remains mounted.
  const processedNotificationIdsRef = useRef<Set<string>>(
    new Set(),
  );

  // ---------------------------------------------------------------------------
  // Automatically Mark Viewed Notification as Read
  // ---------------------------------------------------------------------------

  useEffect(() => {
    if (!query.isSuccess || !query.data) {
      return;
    }

    const notification = query.data;

    // Only SENT notifications are considered unread.
    if (
      notification.status !==
      AdminNotificationStatus.SENT
    ) {
      return;
    }

    const notificationId = notification.publicId;

    // Do not issue the same operation more than once.
    if (
      processedNotificationIdsRef.current.has(
        notificationId,
      )
    ) {
      return;
    }

    // Record the attempt before starting the mutation.
    processedNotificationIdsRef.current.add(
      notificationId,
    );

    markNotificationAsRead(notificationId);
  }, [
    query.isSuccess,
    query.data,
    markNotificationAsRead,
  ]);

  // ---------------------------------------------------------------------------
  // Public Hook Contract
  // ---------------------------------------------------------------------------

  return {
    notification: query.data,

    data: query.data,

    query,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,

    refetch: query.refetch,
  };
}

export default useAdminNotification;
