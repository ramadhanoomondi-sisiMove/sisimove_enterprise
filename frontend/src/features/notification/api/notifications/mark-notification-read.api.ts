
 // -----------------------------------------------------------------------------
 // sisiMove — Mark Notification Read API
 // -----------------------------------------------------------------------------
 //
 // Protected Notification lifecycle API adapter.
 //
 // Backend endpoint:
 //
 //     POST /notifications/me/:notificationPublicId/read
 //
 // Backend responsibility:
 //
 //     SENT → READ
 //
 // The authenticated backend identity determines the notification recipient.
 //
 // -----------------------------------------------------------------------------

 // -----------------------------------------------------------------------------
 // Authentication HTTP
 // -----------------------------------------------------------------------------

 import { authenticatedApiClient } from '@/features/authentication/http';

 // -----------------------------------------------------------------------------
 // Notification Models
 // -----------------------------------------------------------------------------

 import type { Notification } from '../../models';

 // =============================================================================
 // API
 // =============================================================================

 /**
  * Marks the authenticated user's Notification as read.
  *
  * The backend aggregate owns the lifecycle transition and validates whether
  * the Notification is currently readable.
  *
  * The backend response is returned so React Query can reconcile its cached
  * Notification state with authoritative server state.
  */
 export async function markNotificationRead(
   notificationPublicId: string,
 ): Promise<Notification> {
   if (!notificationPublicId) {
     throw new Error(
       'Notification public identifier is required.',
     );
   }

   return authenticatedApiClient.post<Notification>(
     `/notifications/me/${encodeURIComponent(notificationPublicId)}/read`,
   );
 }
