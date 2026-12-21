
 // -----------------------------------------------------------------------------
 // sisiMove — useNotification
 // -----------------------------------------------------------------------------
 //
 // React Query boundary for one Notification.
 //
 // Responsibilities:
 //
 // - execute the Notification detail query;
 // - map the backend response into the frontend Notification model;
 // - expose React Query state;
 // - maintain a stable cache key based on publicId;
 // - control detail-query freshness.
 //
 // Non-responsibilities:
 //
 // - rendering;
 // - authentication;
 // - authorization;
 // - marking the Notification as read;
 // - lifecycle validation;
 // - reference resolution;
 // - navigation.
 //
 // The public Notification identifier is the frontend resource identity.
 //
 // -----------------------------------------------------------------------------

 import {
   useQuery,
 } from '@tanstack/react-query';

 import {
   getNotification,
 } from '../../api/notifications';

 import {
   mapNotification,
 } from '../../mappers';

 // =============================================================================
 // Query Configuration
 // =============================================================================

 /**
  * Detail-query freshness period.
  *
  * The detail query remains cached briefly to avoid unnecessary requests when
  * navigating repeatedly to the same Notification.
  *
  * Successful lifecycle mutations explicitly update this cache using the
  * authoritative Notification response returned by the backend.
  */
 const NOTIFICATION_STALE_TIME = 30_000;

 // =============================================================================
 // Query Key
 // =============================================================================

 /**
  * Builds the canonical cache key for one Notification.
  *
  * Keeping key construction in one place prevents detail components and
  * mutations from accidentally creating different cache identities.
  */
 export function notificationQueryKey(
   notificationPublicId: string,
 ) {
   return [
     'notifications',
     notificationPublicId,
   ] as const;
 }

 // =============================================================================
 // Hook
 // =============================================================================

 /**
  * Loads one Notification by public identifier.
  *
  * The query remains disabled until a usable public identifier is available.
  * This prevents requests such as:
  *
  *     GET /notifications/undefined
  */
 export function useNotification(
   notificationPublicId: string | undefined,
 ) {
   return useQuery({
     queryKey: notificationQueryKey(
       notificationPublicId ?? '',
     ),

     queryFn: async () => {
       /**
        * `enabled` prevents this function from normally executing without an
        * identifier. The guard remains here as a defensive boundary.
        */
       if (!notificationPublicId) {
         throw new Error(
           'Notification public identifier is required.',
         );
       }

       const response = await getNotification(
         notificationPublicId,
       );

       return mapNotification(response);
     },

     /**
      * Do not execute the detail query without a valid public identifier.
      */
     enabled: Boolean(notificationPublicId),

     /**
      * Keep recently retrieved detail data fresh for 30 seconds.
      */
     staleTime: NOTIFICATION_STALE_TIME,
   });
 }
