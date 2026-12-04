// -----------------------------------------------------------------------------
// sisiMove Admin — Devices Query Hook
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Retrieve Devices through the authenticated Devices API.
// - Define shared Device query keys.
// - Expose Device loading, error and refetch states.
//
// Architecture:
// - Backend determines the authenticated identity.
// - No identity query parameter is supplied.
// - API communication remains in adminDevicesApi.
// - TanStack Query manages server data and caching.
// - Frontend filtering remains client-side.
//
// IMPORTANT:
// GET /devices currently returns Devices belonging to the authenticated
// Identity. It is not a global administrative Device directory.
//
// -----------------------------------------------------------------------------

import { useQuery } from '@tanstack/react-query';

import { adminDevicesApi } from '../api';

import type {
  AdminDevice,
} from '../models/admin-device.model';

// =============================================================================
// Query Keys
// =============================================================================

export const adminDeviceKeys = {
  all: ['admin', 'devices'] as const,

  lists: () =>
    [...adminDeviceKeys.all, 'list'] as const,

  list: () =>
    [...adminDeviceKeys.lists(), 'authenticated-identity'] as const,

  active: () =>
    [...adminDeviceKeys.all, 'active'] as const,

  details: () =>
    [...adminDeviceKeys.all, 'detail'] as const,

  detail: (publicId: string) =>
    [
      ...adminDeviceKeys.details(),
      publicId.trim(),
    ] as const,
};

// =============================================================================
// Query Hook
// =============================================================================

/**
 * Retrieve Devices belonging to the authenticated Identity.
 *
 * The backend derives the Identity from the authenticated security principal.
 */
export function useAdminDevices() {
  const devicesQuery = useQuery({
    queryKey: adminDeviceKeys.list(),

    queryFn: (): Promise<readonly AdminDevice[]> =>
      adminDevicesApi.getDevices(),
  });

  return {
    devices: devicesQuery.data ?? [],

    query: devicesQuery,

    isLoading: devicesQuery.isLoading,
    isFetching: devicesQuery.isFetching,
    isError: devicesQuery.isError,
    error: devicesQuery.error,

    refetch: devicesQuery.refetch,
  };
}