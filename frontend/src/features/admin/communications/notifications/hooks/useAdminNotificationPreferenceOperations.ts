
'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';

import { adminNotificationsApiFacade } from '../api';

import {
  AdminCreateNotificationPreferenceRequest,
  AdminUpdateNotificationPreferenceRequest,
} from '../models';

import {
  adminNotificationPreferenceKeys,
} from './useAdminNotificationPreferences';

/**
 * Centralized notification preference operations.
 *
 * Backend operations:
 * POST  /notification-preferences
 * PATCH /notification-preferences/:preferencePublicId
 */
export function useAdminNotificationPreferenceOperations() {
  const queryClient = useQueryClient();

  const invalidatePreferenceQueries = async () => {
    await queryClient.invalidateQueries({
      queryKey: adminNotificationPreferenceKeys.all,
    });
  };

  const createMutation = useMutation({
    mutationFn: (
      request: AdminCreateNotificationPreferenceRequest,
    ) =>
      adminNotificationsApiFacade.preferences.create(request),

    onSuccess: invalidatePreferenceQueries,
  });

  const updateMutation = useMutation({
    mutationFn: ({
      preferencePublicId,
      request,
    }: {
      preferencePublicId: string;
      request: AdminUpdateNotificationPreferenceRequest;
    }) =>
      adminNotificationsApiFacade.preferences.update(
        preferencePublicId.trim(),
        request,
      ),

    onSuccess: async (preference) => {
      await invalidatePreferenceQueries();

      queryClient.setQueryData(
        adminNotificationPreferenceKeys.detail(
          preference.publicId,
        ),
        preference,
      );

      queryClient.setQueryData(
        adminNotificationPreferenceKeys.byMember(
          preference.memberPublicId,
        ),
        preference,
      );
    },
  });

  return {
    create: {
      mutate: createMutation.mutate,
      mutateAsync: createMutation.mutateAsync,
      isPending: createMutation.isPending,
      isError: createMutation.isError,
      error: createMutation.error,
      mutation: createMutation,
    },

    update: {
      mutate: updateMutation.mutate,
      mutateAsync: updateMutation.mutateAsync,
      isPending: updateMutation.isPending,
      isError: updateMutation.isError,
      error: updateMutation.error,
      mutation: updateMutation,
    },
  };
}

export default useAdminNotificationPreferenceOperations;
