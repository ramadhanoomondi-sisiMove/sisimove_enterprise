
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Case Components
 * -----------------------------------------------------------------------------
 *
 * Central export point for support case management components.
 *
 * Includes:
 * - Case status, priority, and category badges.
 * - Case search and filtering.
 * - Case table.
 * - Case header and details.
 * - Case assignment.
 * - Case lifecycle actions.
 * - Case lifecycle timeline.
 *
 * -------------------------------------------------------------------------- */

// =============================================================================
// Case Status Badge
// =============================================================================

export {
  AdminSupportCaseStatusBadge,
  default as DefaultAdminSupportCaseStatusBadge,
} from './AdminSupportCaseStatusBadge';

export type {
  AdminSupportCaseStatusBadgeProps,
} from './AdminSupportCaseStatusBadge';

// =============================================================================
// Case Priority Badge
// =============================================================================

export {
  AdminSupportCasePriorityBadge,
  default as DefaultAdminSupportCasePriorityBadge,
} from './AdminSupportCasePriorityBadge';

export type {
  AdminSupportCasePriorityBadgeProps,
} from './AdminSupportCasePriorityBadge';

// =============================================================================
// Case Category Badge
// =============================================================================

export {
  AdminSupportCaseCategoryBadge,
  default as DefaultAdminSupportCaseCategoryBadge,
} from './AdminSupportCaseCategoryBadge';

export type {
  AdminSupportCaseCategoryBadgeProps,
} from './AdminSupportCaseCategoryBadge';

// =============================================================================
// Case Search
// =============================================================================

export {
  AdminSupportCaseSearch,
  default as DefaultAdminSupportCaseSearch,
} from './AdminSupportCaseSearch';

export type {
  AdminSupportCaseSearchProps,
} from './AdminSupportCaseSearch';

// =============================================================================
// Case Filters
// =============================================================================

export {
  AdminSupportCaseFilters,
  default as DefaultAdminSupportCaseFilters,
} from './AdminSupportCaseFilters';

export type {
  AdminSupportCaseFiltersProps,
} from './AdminSupportCaseFilters';

// =============================================================================
// Case Table
// =============================================================================

export {
  AdminSupportCaseTable,
  default as DefaultAdminSupportCaseTable,
} from './AdminSupportCaseTable';

export type {
  AdminSupportCaseTableProps,
} from './AdminSupportCaseTable';

// =============================================================================
// Case Header
// =============================================================================

export {
  AdminSupportCaseHeader,
  default as DefaultAdminSupportCaseHeader,
} from './AdminSupportCaseHeader';

export type {
  AdminSupportCaseHeaderProps,
} from './AdminSupportCaseHeader';

// =============================================================================
// Case Details
// =============================================================================

export {
  AdminSupportCaseDetails,
  default as DefaultAdminSupportCaseDetails,
} from './AdminSupportCaseDetails';

export type {
  AdminSupportCaseDetailsProps,
} from './AdminSupportCaseDetails';

// =============================================================================
// Case Assignment
// =============================================================================

export {
  AdminSupportCaseAssignment,
  default as DefaultAdminSupportCaseAssignment,
} from './AdminSupportCaseAssignment';

export type {
  AdminSupportCaseAssignmentProps,
} from './AdminSupportCaseAssignment';

// =============================================================================
// Case Actions
// =============================================================================

export {
  AdminSupportCaseActions,
  default as DefaultAdminSupportCaseActions,
} from './AdminSupportCaseActions';

export type {
  AdminSupportCaseActionsProps,
  AdminSupportCaseActionsAvailability,
  AdminSupportCaseAction,
} from './AdminSupportCaseActions';

// =============================================================================
// Case Timeline
// =============================================================================

export {
  AdminSupportCaseTimeline,
  default as DefaultAdminSupportCaseTimeline,
} from './AdminSupportCaseTimeline';

export type {
  AdminSupportCaseTimelineProps,
} from './AdminSupportCaseTimeline';
