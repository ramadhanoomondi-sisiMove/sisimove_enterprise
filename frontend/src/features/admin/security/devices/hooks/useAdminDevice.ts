// -----------------------------------------------------------------------------
// sisiMove Admin — Device Detail Hook
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Fetch one Device by public ID.
// - Prevent requests when the public ID is missing.
// - Expose Device loading, error and refetch states.
//
// Architecture:
// - API access remains in adminDevicesApi.
// - TanStack Query manages server data and caching.
// - Query keys are shared with useAdminDevices.
//
// -----------------------------------------------------------------------------

import { useQuery } from '@tanstack/react-query';

import { adminDevicesApi } from '../api';

import {
  adminDeviceKeys,
} from './useAdminDevices';

// =============================================================================
// Query Hook
// =============================================================================

export function useAdminDevice(
  devicePublicId: string | undefined,
) {
  const publicId = devicePublicId?.trim() ?? '';

  const query = useQuery({
    queryKey: publicId
      ? adminDeviceKeys.detail(publicId)
      : [
          ...adminDeviceKeys.details(),
          'missing-public-id',
        ],

    queryFn: async () => {
      const device =
        await adminDevicesApi.getDevice(publicId);

      if (!device) {
        throw new Error(
          `Device "${publicId}" was not found.`,
        );
      }

      return device;
    },

    enabled: publicId.length > 0,
  });

  return {
    device: query.data,

    query,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,

    refetch: query.refetch,
  };
}