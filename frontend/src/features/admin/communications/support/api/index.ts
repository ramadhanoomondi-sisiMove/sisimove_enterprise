
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support API Exports
 * -----------------------------------------------------------------------------
 *
 * Public export point for the Admin Support API layer.
 *
 * Responsibilities:
 *
 * - Export individual API adapters and their shared instances.
 * - Export the central API facade.
 * - Export API endpoint registries.
 * - Export API request contracts.
 * - Export React Query key definitions.
 *
 * This file contains exports only.
 *
 * -------------------------------------------------------------------------- */

// =============================================================================
// API Adapters
// =============================================================================

export * from './admin-support.api';

// =============================================================================
// API Facade
// =============================================================================

export {
  AdminSupportApiFacade,
  adminSupportApiFacade,
} from './admin-support.api-facade';

// =============================================================================
// API Endpoints
// =============================================================================

export * from './admin-support.endpoints';

// =============================================================================
// React Query Keys
// =============================================================================

export {
  adminSupportQueryKeys,
} from './admin-support.query-keys';
