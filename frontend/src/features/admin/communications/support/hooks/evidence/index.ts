
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Evidence Hooks
 * -----------------------------------------------------------------------------
 *
 * Central export point for Support Case Evidence hooks.
 *
 * Responsibilities:
 *
 * - Export hooks for retrieving evidence attached to a support case.
 * - Export hooks for adding evidence to a support case.
 * - Keep evidence hook imports consistent across the Support feature.
 *
 * -----------------------------------------------------------------------------
 */

// =============================================================================
// Evidence Query Hooks
// =============================================================================

export {
  useAdminSupportCaseEvidence,
} from './useAdminSupportCaseEvidence';

// =============================================================================
// Evidence Mutation Hooks
// =============================================================================

export {
  useAdminSupportEvidenceMutations,
} from './useAdminSupportEvidenceMutations';
