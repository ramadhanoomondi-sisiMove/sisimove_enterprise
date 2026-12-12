
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Cases Hooks
 * -----------------------------------------------------------------------------
 *
 * Central export point for Admin Support Case React Query hooks.
 *
 * Responsibilities:
 *
 * - Export the complete Support Case collection hook.
 * - Export the individual Support Case detail hook.
 * - Export filtered Support Case query hooks.
 * - Export Support Case mutation operations.
 *
 * This file contains exports only.
 *
 * -------------------------------------------------------------------------- */

// =============================================================================
// Support Case Queries
// =============================================================================

export {
  useAdminSupportCases,
} from './useAdminSupportCases';

export {
  useAdminSupportCase,
} from './useAdminSupportCase';

// =============================================================================
// Support Case Filters
// =============================================================================

export {
  useAdminSupportCasesByStatus,
} from './useAdminSupportCasesByStatus';

export {
  useAdminSupportCasesByCategory,
} from './useAdminSupportCasesByCategory';

export {
  useAdminSupportCasesByPriority,
} from './useAdminSupportCasesByPriority';

export {
  useAdminSupportCasesByAssignee,
} from './useAdminSupportCasesByAssignee';

export {
  useAdminSupportCasesByReference,
} from './useAdminSupportCasesByReference';

export {
  useAdminSupportCasesByRequester,
} from './useAdminSupportCasesByRequester';

// =============================================================================
// Support Case Mutations
// =============================================================================

export {
  useAdminSupportCaseMutations,
} from './useAdminSupportCaseMutations';
