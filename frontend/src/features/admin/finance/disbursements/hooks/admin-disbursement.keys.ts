
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Financial Disbursements Query Keys
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Centralize financial disbursement TanStack Query keys.
 * - Provide stable keys for collection, detail and attempts queries.
 * - Provide a shared root key for cache invalidation.
 *
 * Architecture:
 * - Query hooks consume these keys.
 * - Operations hooks invalidate the appropriate key hierarchy.
 * - API communication remains in adminDisbursementsApi.
 * -----------------------------------------------------------------------------
 */

import type { QueryKey } from '@tanstack/react-query';

import type { AdminDisbursementQuery } from '../models';

// =============================================================================
// Query Keys
// =============================================================================

export const adminDisbursementKeys = {
  /**
   * Root key for all financial disbursement queries.
   */
  all: ['admin', 'financial-disbursements'] as const satisfies QueryKey,

  // ===========================================================================
  // Collection
  // ===========================================================================

  collections: () =>
    [...adminDisbursementKeys.all, 'collections'] as const,

  collection: (query: AdminDisbursementQuery) =>
    [
      ...adminDisbursementKeys.collections(),
      query,
    ] as const,

  // ===========================================================================
  // Details
  // ===========================================================================

  details: () =>
    [...adminDisbursementKeys.all, 'details'] as const,

  detail: (disbursementPublicId: string) =>
    [
      ...adminDisbursementKeys.details(),
      disbursementPublicId.trim(),
    ] as const,

  // ===========================================================================
  // Attempts
  // ===========================================================================

  attempts: (disbursementPublicId: string) =>
    [
      ...adminDisbursementKeys.detail(disbursementPublicId),
      'attempts',
    ] as const,
};
