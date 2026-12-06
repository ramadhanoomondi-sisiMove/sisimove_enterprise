// -----------------------------------------------------------------------------
// Admin Identity — Overview Model
// -----------------------------------------------------------------------------

/**
 * Overview data supported by the current Identity count endpoint.
 *
 * GET /identities/count returns a number, not an object containing
 * lifecycle distributions or other statistics.
 */
export interface AdminIdentityOverview {
  totalIdentities: number;
}