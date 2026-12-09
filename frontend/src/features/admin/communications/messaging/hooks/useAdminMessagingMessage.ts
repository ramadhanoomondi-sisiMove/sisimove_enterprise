
import { useQuery } from '@tanstack/react-query';

import {
  adminMessagingApi,
} from '../api';

import {
  adminMessagingMessageKeys,
} from './useAdminMessagingMessages';

// =============================================================================
// Query Hook
// =============================================================================

export function useAdminMessagingMessage(
  messagePublicId: string | undefined,
) {
  const publicId =
    messagePublicId?.trim() ?? '';

  const query = useQuery({
    queryKey: publicId
      ? adminMessagingMessageKeys.detail(publicId)
      : [
          ...adminMessagingMessageKeys.details(),
          'missing-public-id',
        ],

    queryFn: async () => {
      const message =
        await adminMessagingApi.messages.getById(
          publicId,
        );

      if (!message) {
        throw new Error(
          `Message "${publicId}" was not found.`,
        );
      }

      return message;
    },

    enabled: publicId.length > 0,
  });

  return {
    message: query.data,

    data: query.data,

    query,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,

    refetch: query.refetch,
  };
}
