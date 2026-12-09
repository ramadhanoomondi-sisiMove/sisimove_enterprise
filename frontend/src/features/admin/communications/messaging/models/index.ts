//src/features/admin/communications/messaging/models/index.ts
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging Models
 * -----------------------------------------------------------------------------
 *
 * Central exports for the Admin Messaging models.
 *
 * -----------------------------------------------------------------------------
 */

// Enums
export * from './admin-messaging.enums';
export * from './admin-messaging-conversation.enums';
export * from './admin-messaging-participant.enums';
export * from './admin-messaging-message.enums';

// Overview
export * from './admin-messaging-overview.model';

// Conversations
export * from './admin-messaging-conversation.model';
export * from './admin-messaging-conversation-filters.model';
export * from './admin-messaging-conversation-query.model';
export * from './admin-messaging-conversation-operations.model';

// Participants
export * from './admin-messaging-participant.model';
export * from './admin-messaging-participant-operations.model';

// Messages
export * from './admin-messaging-message.model';
export * from './admin-messaging-message-filters.model';
export * from './admin-messaging-message-query.model';
export * from './admin-messaging-message-operations.model';

// Aggregate Operations
export * from './admin-messaging-operations.model';
