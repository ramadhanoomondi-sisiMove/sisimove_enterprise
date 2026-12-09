/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging Shared Components
 * -----------------------------------------------------------------------------
 *
 * Central exports for reusable Admin Messaging presentation components.
 *
 * Components consume frontend messaging models and shared UI primitives.
 * They do not own API requests, persistence, or domain lifecycle operations.
 *
 * -----------------------------------------------------------------------------
 */

// Status
export {
  MessagingStatusBadge,
  type MessagingStatusBadgeProps,
} from './MessagingStatusBadge';

// Conversation Type
export {
  MessagingConversationTypeBadge,
  type MessagingConversationTypeBadgeProps,
} from './MessagingConversationTypeBadge';

// Message Type
export {
  MessagingMessageTypeBadge,
  type MessagingMessageTypeBadgeProps,
} from './MessagingMessageTypeBadge';

// Public Identifier
export {
  MessagingPublicId,
  type MessagingPublicIdProps,
} from './MessagingPublicId';

// Date
export {
  MessagingDate,
  type MessagingDateProps,
} from './MessagingDate';

// Date & Time
export {
  MessagingDateTime,
  type MessagingDateTimeProps,
} from './MessagingDateTime';

// Member Reference
export {
  MessagingMemberReference,
  type MessagingMemberReferenceProps,
} from './MessagingMemberReference';

// Asset Reference
export {
  MessagingAssetReference,
  type MessagingAssetReferenceProps,
} from './MessagingAssetReference';

// Empty State
export {
  MessagingEmptyState,
  type MessagingEmptyStateProps,
} from './MessagingEmptyState';

// Error State
export {
  MessagingErrorState,
  type MessagingErrorStateProps,
} from './MessagingErrorState';

// Loading State
export {
  MessagingLoadingState,
  type MessagingLoadingStateProps,
} from './MessagingLoadingState';

// Capability Indicator
export {
  MessagingCapabilityIndicator,
  type MessagingCapabilityIndicatorProps,
} from './MessagingCapabilityIndicator';