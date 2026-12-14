// -----------------------------------------------------------------------------
// sisiMove — Approve Platform Ownership Change Request DTO
// -----------------------------------------------------------------------------
//
// REST request DTO for the approval of an existing Platform Ownership
// Change Request.
//
// Endpoint:
//
// PATCH /platform-ownership/change-requests/:changeRequestPublicId/approve
//
// Request data sources:
//
//     changeRequestPublicId -> URL parameter
//     reviewing actor       -> authenticated JWT Identity
//     reviewedAt            -> server-generated timestamp
//     correlationId         -> server-generated identifier
//
// This DTO intentionally contains no client-controlled fields.
//
// Security:
// - The client cannot impersonate the reviewing actor.
// - The client cannot supply or manipulate the approval timestamp.
// - The client cannot approve a different request through the body.
// - Application handlers independently enforce ownership authorization.
//
// Approval does NOT complete an ownership transfer.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// DTO
// -----------------------------------------------------------------------------

/**
 * Empty request DTO for approving a Platform Ownership Change Request.
 *
 * All required command data is derived from trusted server-side sources.
 */
export class ApprovePlatformOwnershipChangeRequestDto {}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default ApprovePlatformOwnershipChangeRequestDto;
