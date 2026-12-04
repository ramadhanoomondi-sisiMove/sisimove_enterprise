// -----------------------------------------------------------------------------
// sisiMove Admin — Active Devices Hook
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Retrieve active Devices for the authenticated Identity.
// - Reuse shared Device query keys.
// - Expose loading, error and refetch states.
//
// Architecture:
// - The backend determines the authenticated Identity.
// - No identity query parameter is supplied.
// - API communication remains in adminDevicesApi.
// - TanStack Query manages server data and caching.
//
// -----------------------------------------------------------------------------

import { useQuery } from '@tanstack/react-query';

import { adminDevicesApi } from '../api';

import {
  adminDeviceKeys,
} from './useAdminDevices';

import type {
  AdminDevice,
} from '../models/admin-device.model';

// =============================================================================
// Query Hook
// =============================================================================

export function useAdminActiveDevices() {
  const query = useQuery({
    queryKey: adminDeviceKeys.active(),

    queryFn: (): Promise<readonly AdminDevice[]> =>
      adminDevicesApi.getActiveDevices(),
  });

  return {
    devices: query.data ?? [],

    query,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,

    refetch: query.refetch,
  };
}