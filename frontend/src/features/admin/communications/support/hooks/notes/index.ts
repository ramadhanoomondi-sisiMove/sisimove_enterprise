
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Note Hooks
 * -----------------------------------------------------------------------------
 *
 * Central export point for Admin Support note React Query hooks.
 *
 * Responsibilities:
 *
 * - Export the Support Case notes query hook.
 * - Export note mutation operations.
 *
 * This file contains exports only.
 *
 * -------------------------------------------------------------------------- */

// =============================================================================
// Support Case Notes Query
// =============================================================================

export {
  useAdminSupportCaseNotes,
} from './useAdminSupportCaseNotes';

// =============================================================================
// Support Note Mutations
// =============================================================================

export {
  useAdminSupportNoteMutations,
} from './useAdminSupportNoteMutations';
