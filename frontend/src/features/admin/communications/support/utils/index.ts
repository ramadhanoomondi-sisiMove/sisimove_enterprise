
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Utilities
 * -----------------------------------------------------------------------------
 *
 * Central export point for Admin Support utility functions.
 *
 * Responsibilities:
 *
 * - Expose Support-specific labels and badge variants.
 * - Expose Support date and time formatters.
 * - Expose Support domain and collection helpers.
 *
 * Utility implementations remain in their respective files to maintain
 * separation of concerns and prevent duplicated logic.
 *
 * -------------------------------------------------------------------------- */

// =============================================================================
// Labels and Badge Variants
// =============================================================================

export * from './admin-support-labels';

// =============================================================================
// Date and Time Formatters
// =============================================================================

export * from './admin-support-formatters';

// =============================================================================
// Domain Helpers
// =============================================================================

export * from './admin-support-helpers';
