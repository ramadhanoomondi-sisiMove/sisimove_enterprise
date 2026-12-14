// -----------------------------------------------------------------------------
// sisiMove — Platform Ownership Query Handlers
// -----------------------------------------------------------------------------
//
// Central export point for platform ownership query handlers.
//
// -----------------------------------------------------------------------------

export { default as GetPlatformOwnerHandler } from './get-platform-owner.handler';

export { default as GetPlatformOwnerByIdentityHandler } from './get-platform-owner-by-identity.handler';

export { default as GetPlatformOwnershipStatusHandler } from './get-platform-ownership-status.handler';

export { default as GetPlatformOwnershipChangeRequestHandler } from './get-platform-ownership-change-request.handler';

export { default as ListPlatformOwnershipChangeRequestsHandler } from './list-platform-ownership-change-requests.handler';

export { default as ListPlatformOwnershipAuditEventsHandler } from './list-platform-ownership-audit-events.handler';

export { default as VerifyPlatformOwnerHandler } from './verify-platform-owner.handler';