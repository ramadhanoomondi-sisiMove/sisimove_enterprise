// -----------------------------------------------------------------------------
// Platform Ownership — List Platform Ownership Change Requests Query DTO
// -----------------------------------------------------------------------------
//
// REST query DTO for listing Platform Ownership Change Requests.
//
// This DTO intentionally has no query parameters.
//
// Filtering, sorting, and pagination should only be introduced when the
// application query and query handler explicitly support those capabilities.
//
// This DTO does NOT:
// - create or modify ownership change requests;
// - approve or reject requests;
// - expose internal database identifiers;
// - perform authorization;
// - access persistence.
//
// -----------------------------------------------------------------------------

// =============================================================================
// DTO
// =============================================================================

/**
 * REST query DTO for listing Platform Ownership Change Requests.
 *
 * No query parameters are currently required.
 */
export class ListPlatformOwnershipChangeRequestsQueryDto {}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default ListPlatformOwnershipChangeRequestsQueryDto;
