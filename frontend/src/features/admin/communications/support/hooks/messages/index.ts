
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Message Hooks
 * -----------------------------------------------------------------------------
 *
 * Central export point for Admin Support message React Query hooks.
 *
 * Responsibilities:
 *
 * - Export the Support Case messages query hook.
 * - Export message mutation operations.
 *
 * This file contains exports only.
 *
 * -------------------------------------------------------------------------- */

// =============================================================================
// Support Case Messages Query
// =============================================================================

export {
  useAdminSupportCaseMessages,
} from './useAdminSupportCaseMessages';

// =============================================================================
// Support Message Mutations
// =============================================================================

export {
  useAdminSupportMessageMutations,
} from './useAdminSupportMessageMutations';
