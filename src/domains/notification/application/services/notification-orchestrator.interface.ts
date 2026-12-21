import type { NotificationCreatedEvent } from '../../domain/events/notification-created.event';

/**
 * Coordinates Notification processing after NotificationCreatedEvent.
 *
 * The implementation creates eligible delivery records.
 * Actual delivery is handled by the delivery worker.
 */
export interface NotificationOrchestrator {
  process(event: NotificationCreatedEvent): Promise<void>;
}

export default NotificationOrchestrator;
