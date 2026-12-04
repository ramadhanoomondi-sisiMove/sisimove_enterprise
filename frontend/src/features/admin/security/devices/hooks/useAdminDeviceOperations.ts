// -----------------------------------------------------------------------------
// sisiMove Admin — Device Operations Hook
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Trust a Device.
// - Record a Device observation.
// - Revoke a Device.
// - Invalidate Device queries after successful mutations.
//
// Architecture:
// - API communication is delegated to adminDevicesApi.
// - Mutation payloads reuse existing operation models.
// - Query keys are reused from useAdminDevices.
// - Backend owns authorization and lifecycle decisions.
// - No frontend permission checks are performed.
//
// -----------------------------------------------------------------------------

import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { adminDevicesApi } from '../api';

import {
  adminDeviceKeys,
} from './useAdminDevices';

import type {
  AdminDeviceTrustRequest,
  AdminDeviceRecordSeenRequest,
  AdminDeviceRevokeRequest,
} from '../models/admin-device-operations.model';

// =============================================================================
// Mutation Variables
// =============================================================================

export interface AdminTrustDeviceVariables {
  readonly devicePublicId: string;

  readonly payload: AdminDeviceTrustRequest;
}

export interface AdminRecordDeviceSeenVariables {
  readonly devicePublicId: string;

  readonly payload: AdminDeviceRecordSeenRequest;
}

export interface AdminRevokeDeviceVariables {
  readonly devicePublicId: string;

  readonly payload: AdminDeviceRevokeRequest;
}

// =============================================================================
// Hook
// =============================================================================

export function useAdminDeviceOperations() {
  const queryClient = useQueryClient();

  // ===========================================================================
  // Cache Invalidation
  // ===========================================================================

  const invalidateDevices = async (): Promise<void> => {
    await queryClient.invalidateQueries({
      queryKey: adminDeviceKeys.all,
    });
  };

  // ===========================================================================
  // Trust Device
  // ===========================================================================

  const trustMutation = useMutation({
    mutationFn: ({
      devicePublicId,
      payload,
    }: AdminTrustDeviceVariables) =>
      adminDevicesApi.trustDevice(devicePublicId, payload),

    onSuccess: invalidateDevices,
  });

  // ===========================================================================
  // Record Device Seen
  // ===========================================================================

  const recordSeenMutation = useMutation({
    mutationFn: ({
      devicePublicId,
      payload,
    }: AdminRecordDeviceSeenVariables) =>
      adminDevicesApi.recordDeviceSeen(devicePublicId, payload),

    onSuccess: invalidateDevices,
  });

  // ===========================================================================
  // Revoke Device
  // ===========================================================================

  const revokeMutation = useMutation({
    mutationFn: ({
      devicePublicId,
      payload,
    }: AdminRevokeDeviceVariables) =>
      adminDevicesApi.revokeDevice(devicePublicId, payload),

    onSuccess: invalidateDevices,
  });

  // ===========================================================================
  // Return
  // ===========================================================================

  return {
    // -------------------------------------------------------------------------
    // Trust
    // -------------------------------------------------------------------------

    trustDevice: trustMutation.mutate,
    trustDeviceAsync: trustMutation.mutateAsync,
    isTrustingDevice: trustMutation.isPending,
    trustDeviceError: trustMutation.error,
    trustDeviceMutation: trustMutation,

    // -------------------------------------------------------------------------
    // Record Seen
    // -------------------------------------------------------------------------

    recordDeviceSeen: recordSeenMutation.mutate,
    recordDeviceSeenAsync: recordSeenMutation.mutateAsync,
    isRecordingDeviceSeen: recordSeenMutation.isPending,
    recordDeviceSeenError: recordSeenMutation.error,
    recordDeviceSeenMutation: recordSeenMutation,

    // -------------------------------------------------------------------------
    // Revoke
    // -------------------------------------------------------------------------

    revokeDevice: revokeMutation.mutate,
    revokeDeviceAsync: revokeMutation.mutateAsync,
    isRevokingDevice: revokeMutation.isPending,
    revokeDeviceError: revokeMutation.error,
    revokeDeviceMutation: revokeMutation,
  };
}