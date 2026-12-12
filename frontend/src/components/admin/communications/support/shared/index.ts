
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Shared Components
 * -----------------------------------------------------------------------------
 *
 * Central export point for reusable Support components.
 *
 * Responsibilities:
 *
 * - Expose shared Support components through one import path.
 * - Export public component prop types.
 * - Simplify imports across Support feature modules.
 *
 * -------------------------------------------------------------------------- */

// =============================================================================
// Empty State
// =============================================================================

export {
  AdminSupportEmptyState,
} from './AdminSupportEmptyState';

export type {
  AdminSupportEmptyStateProps,
} from './AdminSupportEmptyState';

// =============================================================================
// Error State
// =============================================================================

export {
  AdminSupportErrorState,
} from './AdminSupportErrorState';

export type {
  AdminSupportErrorStateProps,
} from './AdminSupportErrorState';

// =============================================================================
// Loading State
// =============================================================================

export {
  AdminSupportLoadingState,
} from './AdminSupportLoadingState';

export type {
  AdminSupportLoadingStateProps,
  AdminSupportLoadingVariant,
} from './AdminSupportLoadingState';

// =============================================================================
// Confirmation Dialog
// =============================================================================

export {
  AdminSupportConfirmDialog,
} from './AdminSupportConfirmDialog';

export type {
  AdminSupportConfirmDialogProps,
  AdminSupportConfirmVariant,
} from './AdminSupportConfirmDialog';

// =============================================================================
// Section Header
// =============================================================================

export {
  AdminSupportSectionHeader,
} from './AdminSupportSectionHeader';

export type {
  AdminSupportSectionHeaderProps,
} from './AdminSupportSectionHeader';
