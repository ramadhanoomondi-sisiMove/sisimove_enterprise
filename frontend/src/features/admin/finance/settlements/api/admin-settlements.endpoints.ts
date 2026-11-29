// -----------------------------------------------------------------------------
// Admin Settlements — API Endpoints
// -----------------------------------------------------------------------------
//
// Centralized endpoint definitions for Financial Settlement administration.
//
// Responsibilities:
// - Define collection and resource paths.
// - Construct nested resource paths.
// - Serialize collection query parameters.
//
// Non-responsibilities:
// - HTTP execution.
// - Authentication.
// - Request validation.
// - Response mapping.
// - Business logic.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Models
// -----------------------------------------------------------------------------

import type { AdminSettlementQuery } from '../models/admin-settlement-query.model';

// -----------------------------------------------------------------------------
// Base Path
// -----------------------------------------------------------------------------

const BASE_PATH = '/financial-settlements';

// -----------------------------------------------------------------------------
// Query Parameters
// -----------------------------------------------------------------------------

/**
 * Serializes settlement query options into URL query parameters.
 *
 * Undefined and empty values are omitted.
 */
function buildQueryString(
  query?: AdminSettlementQuery,
): string {
  if (query === undefined) {
    return '';
  }

  const parameters = new URLSearchParams();

  const entries = Object.entries(query) as [
    keyof AdminSettlementQuery,
    AdminSettlementQuery[keyof AdminSettlementQuery],
  ][];

  for (const [key, value] of entries) {
    if (value === undefined || value === null || value === '') {
      continue;
    }

    parameters.set(key, String(value));
  }

  const serialized = parameters.toString();

  return serialized.length > 0
    ? `?${serialized}`
    : '';
}

// -----------------------------------------------------------------------------
// Endpoints
// -----------------------------------------------------------------------------

export const ADMIN_SETTLEMENT_ENDPOINTS = {
  // ===========================================================================
  // Collection
  // ===========================================================================

  /**
   * GET /financial-settlements
   */
  collection: (query?: AdminSettlementQuery): string =>
    `${BASE_PATH}${buildQueryString(query)}`,

  // ===========================================================================
  // Settlement
  // ===========================================================================

  /**
   * GET /financial-settlements/:settlementPublicId
   */
  detail: (settlementPublicId: string): string =>
    `${BASE_PATH}/${encodeURIComponent(settlementPublicId)}`,

  // ===========================================================================
  // Settlement Items
  // ===========================================================================

  /**
   * GET /financial-settlements/:settlementPublicId/items
   */
  items: (settlementPublicId: string): string =>
    `${BASE_PATH}/${encodeURIComponent(settlementPublicId)}/items`,

  /**
   * POST /financial-settlements/:settlementPublicId/items/:itemPublicId/allocate
   */
  allocateItem: (
    settlementPublicId: string,
    itemPublicId: string,
  ): string =>
    `${BASE_PATH}/${encodeURIComponent(settlementPublicId)}` +
    `/items/${encodeURIComponent(itemPublicId)}/allocate`,

  // ===========================================================================
  // Settlement Operations
  // ===========================================================================

  /**
   * POST /financial-settlements/:settlementPublicId/process
   */
  process: (settlementPublicId: string): string =>
    `${BASE_PATH}/${encodeURIComponent(settlementPublicId)}/process`,

  /**
   * POST /financial-settlements/:settlementPublicId/complete
   */
  complete: (settlementPublicId: string): string =>
    `${BASE_PATH}/${encodeURIComponent(settlementPublicId)}/complete`,

  /**
   * POST /financial-settlements/:settlementPublicId/fail
   */
  fail: (settlementPublicId: string): string =>
    `${BASE_PATH}/${encodeURIComponent(settlementPublicId)}/fail`,

  /**
   * POST /financial-settlements/:settlementPublicId/cancel
   */
  cancel: (settlementPublicId: string): string =>
    `${BASE_PATH}/${encodeURIComponent(settlementPublicId)}/cancel`,
} as const;

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default ADMIN_SETTLEMENT_ENDPOINTS;