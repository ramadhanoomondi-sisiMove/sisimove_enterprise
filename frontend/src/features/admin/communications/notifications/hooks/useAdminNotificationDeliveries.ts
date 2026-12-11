
import { useQuery } from '@tanstack/react-query';

import {
  adminNotificationsApiFacade,
} from '../api';

// =============================================================================
// Query Keys
// =============================================================================

export const adminNotificationDeliveryKeys = {
  all: [
    'admin',
    'notifications',
    'deliveries',
  ] as const,

  lists: () =>
    [
      ...adminNotificationDeliveryKeys.all,
      'list',
    ] as const,

  list: (notificationPublicId: string) =>
    [
      ...adminNotificationDeliveryKeys.lists(),
      notificationPublicId.trim(),
    ] as const,
};

// =============================================================================
// Query Hook
// =============================================================================

export function useAdminNotificationDeliveries(
  notificationPublicId: string | undefined,
) {
  const publicId =
    notificationPublicId?.trim() ?? '';

  const query = useQuery({
    queryKey: publicId
      ? adminNotificationDeliveryKeys.list(publicId)
      : [
          ...adminNotificationDeliveryKeys.lists(),
          'missing-notification-public-id',
        ],

    queryFn: () =>
      adminNotificationsApiFacade.deliveries.getAll(
        publicId,
      ),

    enabled: publicId.length > 0,
  });

  return {
    deliveries: query.data ?? [],

    data: query.data,

    query,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,

    refetch: query.refetch,
  };
}
