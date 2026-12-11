
'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';

import { adminNotificationsApiFacade } from '../api';

import {
  AdminCreateNotificationRequest,
  AdminFailNotificationRequest,
} from '../models';

import { adminNotificationKeys } from './useAdminNotifications';

/**
 * Centralized notification operations.
 *
 * Backend operations:
 * POST   /notifications
 * POST   /notifications/:notificationPublicId/send
 * POST   /notifications/:notificationPublicId/read
 * POST   /notifications/:notificationPublicId/fail
 * POST   /notifications/:notificationPublicId/cancel
 */
export function useAdminNotificationOperations() {
  const queryClient = useQueryClient();

  const invalidateNotifications = async () => {
    await queryClient.invalidateQueries({
      queryKey: adminNotificationKeys.all,
    });
  };

  const createMutation = useMutation({
    mutationFn: (request: AdminCreateNotificationRequest) =>
      adminNotificationsApiFacade.notifications.create(request),

    onSuccess: invalidateNotifications,
  });

  const sendMutation = useMutation({
    mutationFn: (notificationPublicId: string) =>
      adminNotificationsApiFacade.notifications.send(
        notificationPublicId.trim(),
      ),

    onSuccess: invalidateNotifications,
  });

  const markAsReadMutation = useMutation({
    mutationFn: (notificationPublicId: string) =>
      adminNotificationsApiFacade.notifications.markAsRead(
        notificationPublicId.trim(),
      ),

    onSuccess: invalidateNotifications,
  });

  const failMutation = useMutation({
    mutationFn: ({
      notificationPublicId,
      request,
    }: {
      notificationPublicId: string;
      request: AdminFailNotificationRequest;
    }) =>
      adminNotificationsApiFacade.notifications.fail(
        notificationPublicId.trim(),
        request,
      ),

    onSuccess: invalidateNotifications,
  });

  const cancelMutation = useMutation({
    mutationFn: (notificationPublicId: string) =>
      adminNotificationsApiFacade.notifications.cancel(
        notificationPublicId.trim(),
      ),

    onSuccess: invalidateNotifications,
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

    send: {
      mutate: sendMutation.mutate,
      mutateAsync: sendMutation.mutateAsync,
      isPending: sendMutation.isPending,
      isError: sendMutation.isError,
      error: sendMutation.error,
      mutation: sendMutation,
    },

    markAsRead: {
      mutate: markAsReadMutation.mutate,
      mutateAsync: markAsReadMutation.mutateAsync,
      isPending: markAsReadMutation.isPending,
      isError: markAsReadMutation.isError,
      error: markAsReadMutation.error,
      mutation: markAsReadMutation,
    },

    fail: {
      mutate: failMutation.mutate,
      mutateAsync: failMutation.mutateAsync,
      isPending: failMutation.isPending,
      isError: failMutation.isError,
      error: failMutation.error,
      mutation: failMutation,
    },

    cancel: {
      mutate: cancelMutation.mutate,
      mutateAsync: cancelMutation.mutateAsync,
      isPending: cancelMutation.isPending,
      isError: cancelMutation.isError,
      error: cancelMutation.error,
      mutation: cancelMutation,
    },
  };
}

export default useAdminNotificationOperations;
