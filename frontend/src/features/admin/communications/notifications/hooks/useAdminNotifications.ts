
import { useQuery } from '@tanstack/react-query';

import {
  adminNotificationsApiFacade,
} from '../api';

// =============================================================================
// Query Keys
// =============================================================================

export const adminNotificationKeys = {
  all: [
    'admin',
    'notifications',
  ] as const,

  lists: () =>
    [
      ...adminNotificationKeys.all,
      'list',
    ] as const,

  list: () =>
    [
      ...adminNotificationKeys.lists(),
    ] as const,

  details: () =>
    [
      ...adminNotificationKeys.all,
      'detail',
    ] as const,

  detail: (publicId: string) =>
    [
      ...adminNotificationKeys.details(),
      publicId.trim(),
    ] as const,
};

// =============================================================================
// Query Hook
// =============================================================================

export function useAdminNotifications() {
  const notificationsQuery = useQuery({
    queryKey: adminNotificationKeys.list(),

    queryFn: () =>
      adminNotificationsApiFacade.notifications.getAll(),
  });

  return {
    notifications:
      notificationsQuery.data ?? [],

    data: notificationsQuery.data,

    query: notificationsQuery,

    isLoading: notificationsQuery.isLoading,
    isFetching: notificationsQuery.isFetching,
    isError: notificationsQuery.isError,
    error: notificationsQuery.error,

    refetch: notificationsQuery.refetch,
  };
}
