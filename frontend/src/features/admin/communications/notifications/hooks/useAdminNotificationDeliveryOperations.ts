
'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';

import { adminNotificationsApiFacade } from '../api';

import {
  AdminCreateNotificationDeliveryRequest,
  AdminFailNotificationDeliveryRequest,
  AdminSendNotificationDeliveryRequest,
} from '../models';

import { adminNotificationKeys } from './useAdminNotifications';

import {
  adminNotificationDeliveryKeys,
} from './useAdminNotificationDeliveries';

/**
 * Centralized notification delivery operations.
 *
 * Deliveries are child entities of a notification.
 * All delivery routes therefore require the parent notification ID.
 */
export function useAdminNotificationDeliveryOperations() {
  const queryClient = useQueryClient();

  const invalidateDeliveryQueries = async (
    notificationPublicId: string,
  ) => {
    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: adminNotificationKeys.all,
      }),
      queryClient.invalidateQueries({
        queryKey: adminNotificationDeliveryKeys.list(
          notificationPublicId,
        ),
      }),
    ]);
  };

  const createMutation = useMutation({
    mutationFn: ({
      notificationPublicId,
      request,
    }: {
      notificationPublicId: string;
      request: AdminCreateNotificationDeliveryRequest;
    }) =>
      adminNotificationsApiFacade.deliveries.create(
        notificationPublicId.trim(),
        request,
      ),

    onSuccess: async (_data, variables) => {
      await invalidateDeliveryQueries(
        variables.notificationPublicId.trim(),
      );
    },
  });

  const sendMutation = useMutation({
    mutationFn: ({
      notificationPublicId,
      deliveryPublicId,
      request,
    }: {
      notificationPublicId: string;
      deliveryPublicId: string;
      request?: AdminSendNotificationDeliveryRequest;
    }) =>
      adminNotificationsApiFacade.deliveries.send(
        notificationPublicId.trim(),
        deliveryPublicId.trim(),
        request,
      ),

    onSuccess: async (_data, variables) => {
      await invalidateDeliveryQueries(
        variables.notificationPublicId.trim(),
      );
    },
  });

  const deliverMutation = useMutation({
    mutationFn: ({
      notificationPublicId,
      deliveryPublicId,
    }: {
      notificationPublicId: string;
      deliveryPublicId: string;
    }) =>
      adminNotificationsApiFacade.deliveries.markAsDelivered(
        notificationPublicId.trim(),
        deliveryPublicId.trim(),
      ),

    onSuccess: async (_data, variables) => {
      await invalidateDeliveryQueries(
        variables.notificationPublicId.trim(),
      );
    },
  });

  const failMutation = useMutation({
    mutationFn: ({
      notificationPublicId,
      deliveryPublicId,
      request,
    }: {
      notificationPublicId: string;
      deliveryPublicId: string;
      request: AdminFailNotificationDeliveryRequest;
    }) =>
      adminNotificationsApiFacade.deliveries.fail(
        notificationPublicId.trim(),
        deliveryPublicId.trim(),
        request,
      ),

    onSuccess: async (_data, variables) => {
      await invalidateDeliveryQueries(
        variables.notificationPublicId.trim(),
      );
    },
  });

  const cancelMutation = useMutation({
    mutationFn: ({
      notificationPublicId,
      deliveryPublicId,
    }: {
      notificationPublicId: string;
      deliveryPublicId: string;
    }) =>
      adminNotificationsApiFacade.deliveries.cancel(
        notificationPublicId.trim(),
        deliveryPublicId.trim(),
      ),

    onSuccess: async (_data, variables) => {
      await invalidateDeliveryQueries(
        variables.notificationPublicId.trim(),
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

    send: {
      mutate: sendMutation.mutate,
      mutateAsync: sendMutation.mutateAsync,
      isPending: sendMutation.isPending,
      isError: sendMutation.isError,
      error: sendMutation.error,
      mutation: sendMutation,
    },

    deliver: {
      mutate: deliverMutation.mutate,
      mutateAsync: deliverMutation.mutateAsync,
      isPending: deliverMutation.isPending,
      isError: deliverMutation.isError,
      error: deliverMutation.error,
      mutation: deliverMutation,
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

export default useAdminNotificationDeliveryOperations;
