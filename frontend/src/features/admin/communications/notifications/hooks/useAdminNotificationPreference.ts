
'use client';

import { useQuery } from '@tanstack/react-query';

import { adminNotificationsApiFacade } from '../api';

import {
  adminNotificationPreferenceKeys,
} from './useAdminNotificationPreferences';

/**
 * Retrieves a notification preference by its public ID.
 *
 * Backend endpoint:
 * GET /notification-preferences/:preferencePublicId
 */
export function useAdminNotificationPreference(
  preferencePublicId: string | undefined,
) {
  const publicId = preferencePublicId?.trim() ?? '';

  const query = useQuery({
    queryKey: publicId
      ? adminNotificationPreferenceKeys.detail(publicId)
      : [
          ...adminNotificationPreferenceKeys.details(),
          'missing-preference-public-id',
        ],

    queryFn: () =>
      adminNotificationsApiFacade.preferences.getByPublicId(publicId),

    enabled: publicId.length > 0,
  });

  return {
    preference: query.data,
    data: query.data,
    query,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,

    refetch: query.refetch,
  };
}

export default useAdminNotificationPreference;
