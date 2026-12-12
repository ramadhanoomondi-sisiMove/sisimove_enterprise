
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Feature
 * -----------------------------------------------------------------------------
 *
 * Public export boundary for the Admin Support feature.
 *
 * Responsibilities:
 *
 * - Expose Support API adapters, endpoints, and query keys.
 * - Expose Support domain models and enums.
 * - Expose Support response mappers.
 * - Expose Support React Query hooks.
 * - Expose Support request and response types.
 * - Expose Support formatting and helper utilities.
 * - Expose Support components and feature pages.
 *
 * Feature modules should import Support functionality through this
 * public entry point whenever practical.
 *
 * -----------------------------------------------------------------------------
 */

// =============================================================================
// API
// =============================================================================

export * from './api';

// =============================================================================
// Models
// =============================================================================

export * from './models';

// =============================================================================
// Mappers
// =============================================================================

export * from './mappers';

// =============================================================================
// Hooks
// =============================================================================

export * from './hooks';

// =============================================================================
// Types
// =============================================================================

export * from './types/admin-support-response.types';
