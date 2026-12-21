
 // -----------------------------------------------------------------------------
 // sisiMove — useMarkNotificationRead
 // -----------------------------------------------------------------------------
 //
 // React Query mutation boundary for the Notification READ lifecycle command.
 //
 // Backend transition:
 //
 //     SENT → READ
 //
 // Responsibilities:
 //
 // - execute the backend read command;
 // - expose mutation state;
 // - prevent duplicate simultaneous read requests;
 // - reconcile the affected Notification detail cache;
 // - reconcile the Notification collection cache;
 // - preserve backend-authoritative lifecycle state.
 //
 // Non-responsibilities:
 //
 // - deciding whether a Notification may be read;
 // - setting readAt locally;
 // - changing Notification status locally;
 // - authorization;
 // - authentication;
 // - rendering;
 // - navigation.
 //
 // The backend aggregate remains authoritative for the lifecycle transition.
 //
 // Cache strategy:
 //
 // 1. Send the read command to the backend.
 // 2. Receive the authoritative updated Notification response.
 // 3. Map the response into the frontend Notification model.
 // 4. Update the affected detail cache.
 // 5. Invalidate the Notification collection cache.
 // 6. Allow NotificationBell to recalculate unread count from the refreshed
 //    backend-authoritative collection.
 //
 // We deliberately do not optimistically change SENT → READ locally.
 //
 // -----------------------------------------------------------------------------

 import {
   useMutation,
   useQueryClient,
 } from '@tanstack/react-query';

 import {
   markNotificationRead,
 } from '../../api/notifications';

 import {
   mapNotification,
 } from '../../mappers';

 import {
   NOTIFICATIONS_QUERY_KEY,
   notificationQueryKey,
 } from '../queries';

 // =============================================================================
 // Hook
 // =============================================================================

 /**
  * Marks a Notification as read.
  *
  * The backend returns the authoritative Notification response after applying
  * the lifecycle transition.
  *
  * The resulting response is used to reconcile the detail cache, while the
  * collection cache is invalidated to refresh the authenticated notification
  * inbox and header unread count.
  */
 export function useMarkNotificationRead() {
   const queryClient = useQueryClient();

   return useMutation({
     mutationFn: async (
       notificationPublicId: string,
     ) => {
       if (!notificationPublicId) {
         throw new Error(
           'Notification public identifier is required.',
         );
       }

       const response = await markNotificationRead(
         notificationPublicId,
       );

       return mapNotification(response);
     },

     onSuccess: async (notification) => {
       // ---------------------------------------------------------------------
       // Update Notification Detail Cache
       // ---------------------------------------------------------------------
       //
       // Use the authoritative backend response.
       //
       // No local lifecycle transition is performed.
       //
       // ---------------------------------------------------------------------

       queryClient.setQueryData(
         notificationQueryKey(
           notification.publicId,
         ),
         notification,
       );

       // ---------------------------------------------------------------------
       // Invalidate Notification Collection Cache
       // ---------------------------------------------------------------------
       //
       // The collection may contain the same Notification.
       //
       // Refetching ensures the header unread count is derived from the
       // authoritative collection response.
       //
       // ---------------------------------------------------------------------

       await queryClient.invalidateQueries({
         queryKey: NOTIFICATIONS_QUERY_KEY,
         exact: true,
       });
     },
   });
 }
