// -----------------------------------------------------------------------------
// Platform Ownership — Get Platform Owner Query DTO
// -----------------------------------------------------------------------------
//
// REST query DTO for retrieving the designated SisiMove Platform Owner.
//
// The platform has one primary owner, identified by the singleton ownership
// record. Therefore, this query does not require an owner ID or Identity ID.
//
// This DTO does NOT:
// - accept an owner identity from the client;
// - modify platform ownership;
// - expose internal database identifiers;
// - perform authorization;
// - access persistence.
//
// Authorization is enforced by the application and security layers.
//
// -----------------------------------------------------------------------------

// =============================================================================
// DTO
// =============================================================================

/**
 * REST query DTO for retrieving the designated Platform Owner.
 *
 * No query parameters are required because the platform maintains
 * a single primary ownership record.
 */
export class GetPlatformOwnerQueryDto {}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetPlatformOwnerQueryDto;
