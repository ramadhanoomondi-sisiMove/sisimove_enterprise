// -----------------------------------------------------------------------------
// Platform Ownership — List Platform Ownership Audit Events Query DTO
// -----------------------------------------------------------------------------
//
// REST query DTO for listing Platform Ownership Audit Events.
//
// This DTO intentionally has no query parameters.
//
// Audit events provide a historical record of platform ownership operations,
// including initialization, ownership changes, recovery, and protection
// violations.
//
// This DTO does NOT:
// - create or modify audit events;
// - delete or rewrite audit history;
// - expose internal database identifiers;
// - perform authorization;
// - access persistence.
//
// Audit records remain append-only.
//
// -----------------------------------------------------------------------------

// =============================================================================
// DTO
// =============================================================================

/**
 * REST query DTO for listing Platform Ownership Audit Events.
 *
 * No query parameters are currently required.
 */
export class ListPlatformOwnershipAuditEventsQueryDto {}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default ListPlatformOwnershipAuditEventsQueryDto;
