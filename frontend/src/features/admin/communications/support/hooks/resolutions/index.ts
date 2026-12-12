
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Resolution Hooks
 * -----------------------------------------------------------------------------
 *
 * Central export point for Support Case Resolution hooks.
 *
 * Responsibilities:
 *
 * - Export the hook for retrieving a support case resolution.
 * - Export the hook for creating a support case resolution.
 * - Keep resolution hook imports consistent across the Support feature.
 *
 * -----------------------------------------------------------------------------
 */

// =============================================================================
// Resolution Query Hooks
// =============================================================================

export {
  useAdminSupportCaseResolution,
} from './useAdminSupportCaseResolution';

// =============================================================================
// Resolution Mutation Hooks
// =============================================================================

export {
  useAdminSupportResolutionMutations,
} from './useAdminSupportResolutionMutations';
