
import { useQuery } from '@tanstack/react-query';

import {
  adminNotificationsApiFacade,
} from '../api';

import {
  adminNotificationKeys,
} from './useAdminNotifications';

// =============================================================================
// Query Hook
// =============================================================================

export function useAdminNotification(
  notificationPublicId: string | undefined,
) {
  const publicId =
    notificationPublicId?.trim() ?? '';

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
