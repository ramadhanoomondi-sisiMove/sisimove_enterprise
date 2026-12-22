
// -----------------------------------------------------------------------------
// sisiMove — useNotifications
// -----------------------------------------------------------------------------
//
// React Query boundary for the authenticated user's Notification collection.
//
// Responsibilities:
//
// - execute the Notification collection query;
// - map backend responses into frontend Notification models;
// - provide React Query loading/error/data state;
// - provide explicit refetch support;
// - periodically refresh the Notification collection;
// - define the Notification collection cache identity.
//
// Non-responsibilities:
//
// - rendering;
// - authentication;
// - authorization;
// - Notification lifecycle decisions;
// - unread-state mutation;
// - navigation;
// - reference resolution;
// - notification orchestration.
//
// Component ownership:
//
// Components that need Notification collection data call this hook directly.
// Pages do not act as Notification data coordinators.
//
// Data flow:
//
//     Notification component
//             │
//             ▼
//     useNotifications()
//             │
//             ▼
//     getNotifications()
//             │
//             ▼
//     authenticatedApiClient
//             │
//             ▼
//     SisiMove API
//
// Refresh strategy:
//
// - refresh every 5 seconds while the application is active;
// - do not poll while the browser is in the background;
// - preserve cached data during background refreshes;
// - refresh when the user returns to the application;
// - allow manual and mutation-triggered invalidation.
//
// -----------------------------------------------------------------------------

import { useQuery } from '@tanstack/react-query';

import { getNotifications } from '../../api/notifications';

import { mapNotifications } from '../../mappers';

// =============================================================================
// Query Configuration
// =============================================================================

/**
 * Notification collection polling interval.
 *
 * A five-second interval reduces the delay between backend notification
 * delivery and frontend notification visibility.
 */
const NOTIFICATIONS_REFETCH_INTERVAL = 5_000;

// =============================================================================
// Query Key
// =============================================================================

/**
 * Canonical React Query key for the authenticated user's Notifications.
 *
 * The backend derives the recipient from the authenticated session, so the
 * current collection does not require a recipientPublicId in its cache key.
 */
export const NOTIFICATIONS_QUERY_KEY = ['notifications'] as const;

// =============================================================================
// Hook
// =============================================================================

/**
 * Loads the authenticated user's Notifications.
 *
 * The returned collection is backend-authoritative and is shared through
 * React Query's cache.
 *
 * New Notifications are detected through periodic background refetching.
 */
export function useNotifications() {
  return useQuery({
    queryKey: NOTIFICATIONS_QUERY_KEY,

    queryFn: async () => {
      const response = await getNotifications();

      return mapNotifications(response);
    },

    /**
     * Check for newly available Notifications every five seconds.
     */
    refetchInterval: NOTIFICATIONS_REFETCH_INTERVAL,

    /**
     * Avoid unnecessary polling when the browser is in the background.
     */
    refetchIntervalInBackground: false,

    /**
     * Refresh immediately when the user returns to the application.
     */
    refetchOnWindowFocus: true,

    /**
     * Keep the last successful notification collection available while
     * background refreshes execute.
     */
    placeholderData: (previousData) => previousData,
  });
}
