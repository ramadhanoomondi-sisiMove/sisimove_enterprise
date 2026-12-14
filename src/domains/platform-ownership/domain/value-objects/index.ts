// -----------------------------------------------------------------------------
// Platform Ownership — Domain Value Objects
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Public Identifiers
// -----------------------------------------------------------------------------

export { PlatformOwnerPublicId } from './platform-owner-public-id.vo';

export { PlatformOwnerIdentityPublicId } from './platform-owner-identity-public-id.vo';

export { PlatformOwnerAppointedByPublicId } from './platform-owner-appointed-by-public-id.vo';

export { PlatformOwnershipChangeRequestPublicId } from './platform-ownership-change-request-public-id.vo';

export { PlatformOwnershipAuditEventPublicId } from './platform-ownership-audit-event-public-id.vo';

// -----------------------------------------------------------------------------
// Lifecycle Status
// -----------------------------------------------------------------------------

export {
  PlatformOwnershipChangeRequestStatus,
  PLATFORM_OWNERSHIP_CHANGE_REQUEST_STATUSES,
} from './platform-ownership-change-request-status.vo';

export type {
  PlatformOwnershipChangeRequestStatusValue,
  PlatformOwnershipChangeRequestStatusProps,
} from './platform-ownership-change-request-status.vo';

// -----------------------------------------------------------------------------
// Audit Event Types
// -----------------------------------------------------------------------------

export {
  PlatformOwnershipAuditEventType,
  PLATFORM_OWNERSHIP_AUDIT_EVENT_TYPES,
} from './platform-ownership-audit-event-type.vo';

export type {
  PlatformOwnershipAuditEventTypeValue,
  PlatformOwnershipAuditEventTypeProps,
} from './platform-ownership-audit-event-type.vo';

// -----------------------------------------------------------------------------
// Reason
// -----------------------------------------------------------------------------

export { PlatformOwnershipReason } from './platform-ownership-reason.vo';

export type { PlatformOwnershipReasonProps } from './platform-ownership-reason.vo';

export { PlatformOwnershipActorPublicId } from './platform-ownership-actor-public-id.vo';
