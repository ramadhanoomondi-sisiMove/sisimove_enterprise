// -----------------------------------------------------------------------------
// Admin Settlements — API
// -----------------------------------------------------------------------------
//
// Authenticated API adapter for Financial Settlement administration.
//
// Responsibilities:
// - Execute authenticated Financial Settlement requests.
// - Define feature-specific request contracts.
// - Delegate endpoint construction.
// - Delegate response mapping.
//
// Non-responsibilities:
// - Authentication session management.
// - Direct token access.
// - Domain lifecycle validation.
// - Financial calculations.
// - UI state management.
// - Permission enforcement.
//
// Architectural boundary:
//
//   Admin Components / Hooks
//             │
//             ▼
//   AdminSettlementsApi
//             │
//             ├── AdminSettlementEndpoints
//             │
//             ├── AdminSettlementMappers
//             │
//             ▼
//   AuthenticatedApiClient
//             │
//             ▼
//   Foundation ApiClient
//             │
//             ▼
//   SisiMove API
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Authentication — HTTP
// -----------------------------------------------------------------------------

import { authenticatedApiClient } from '@/features/authentication/http/authenticated-api-client';

// -----------------------------------------------------------------------------
// Models
// -----------------------------------------------------------------------------

import type { AdminSettlement } from '../models/admin-settlement.model';

import type { AdminSettlementItem } from '../models/admin-settlement-item.model';

import type { AdminSettlementQuery } from '../models/admin-settlement-query.model';

// -----------------------------------------------------------------------------
// Mappers
// -----------------------------------------------------------------------------

import { AdminSettlementMapper } from '../mappers/admin-settlement.mapper';

import { AdminSettlementItemMapper } from '../mappers/admin-settlement-item.mapper';

// -----------------------------------------------------------------------------
// Endpoints
// -----------------------------------------------------------------------------

import { ADMIN_SETTLEMENT_ENDPOINTS } from './admin-settlements.endpoints';

// -----------------------------------------------------------------------------
// Request Contracts
// -----------------------------------------------------------------------------

/**
 * Shared correlation metadata for settlement commands.
 *
 * Keeping this contract shared avoids repeating the same metadata fields
 * across operation request interfaces.
 */
export interface AdminSettlementOperationMetadata {
  readonly correlationId?: string;

  readonly causationId?: string;
}

// -----------------------------------------------------------------------------
// Create
// -----------------------------------------------------------------------------

/**
 * Request body for creating a Financial Settlement.
 *
 * Corresponds to CreateFinancialSettlementRequestDto.
 */
export interface CreateAdminSettlementRequest
  extends AdminSettlementOperationMetadata {
  readonly currency: string;
}

// -----------------------------------------------------------------------------
// Process
// -----------------------------------------------------------------------------

/**
 * Request body for processing a Financial Settlement.
 *
 * Corresponds to ProcessFinancialSettlementRequestDto.
 */
export type ProcessAdminSettlementRequest =
  AdminSettlementOperationMetadata;

// -----------------------------------------------------------------------------
// Allocate Item
// -----------------------------------------------------------------------------

/**
 * Request body for allocating a Settlement Item.
 *
 * Corresponds to AllocateFinancialSettlementItemRequestDto.
 */
export type AllocateAdminSettlementItemRequest =
  AdminSettlementOperationMetadata;

// -----------------------------------------------------------------------------
// Complete
// -----------------------------------------------------------------------------

/**
 * Request body for completing a Financial Settlement.
 *
 * Corresponds to CompleteFinancialSettlementRequestDto.
 */
export type CompleteAdminSettlementRequest =
  AdminSettlementOperationMetadata;

// -----------------------------------------------------------------------------
// Fail
// -----------------------------------------------------------------------------

/**
 * Request body for failing a Financial Settlement.
 *
 * Corresponds to FailFinancialSettlementRequestDto.
 */
export interface FailAdminSettlementRequest
  extends AdminSettlementOperationMetadata {
  readonly reason: string;
}

// -----------------------------------------------------------------------------
// Cancel
// -----------------------------------------------------------------------------

/**
 * Request body for cancelling a Financial Settlement.
 *
 * Corresponds to CancelFinancialSettlementRequestDto.
 */
export interface CancelAdminSettlementRequest
  extends AdminSettlementOperationMetadata {
  readonly reason: string;
}

// -----------------------------------------------------------------------------
// API
// -----------------------------------------------------------------------------

export class AdminSettlementsApi {
  // ===========================================================================
  // Queries
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // Get All
  // ---------------------------------------------------------------------------

  /**
   * Retrieves Financial Settlements.
   *
   * The backend currently returns an unpaginated collection.
   *
   * Query parameters are forwarded for compatibility with the settlement
   * query contract, but filtering and pagination must be implemented by the
   * backend before they can be relied upon.
   */
  public async getAll(
    query?: AdminSettlementQuery,
  ): Promise<AdminSettlement[]> {
    const response = await authenticatedApiClient.get<
      AdminSettlement[]
    >(
      ADMIN_SETTLEMENT_ENDPOINTS.collection(query),
    );

    return AdminSettlementMapper.toModels(response);
  }

  // ---------------------------------------------------------------------------
  // Get One
  // ---------------------------------------------------------------------------

  /**
   * Retrieves a Financial Settlement by public identifier.
   */
  public async get(
    settlementPublicId: string,
  ): Promise<AdminSettlement | null> {
    const response = await authenticatedApiClient.get<
      AdminSettlement | null
    >(
      ADMIN_SETTLEMENT_ENDPOINTS.detail(settlementPublicId),
    );

    return response === null
      ? null
      : AdminSettlementMapper.toModel(response);
  }

  // ---------------------------------------------------------------------------
  // Get Items
  // ---------------------------------------------------------------------------

  /**
   * Retrieves Settlement Items belonging to a Financial Settlement.
   */
  public async getItems(
    settlementPublicId: string,
  ): Promise<AdminSettlementItem[]> {
    const response = await authenticatedApiClient.get<
      AdminSettlementItem[]
    >(
      ADMIN_SETTLEMENT_ENDPOINTS.items(settlementPublicId),
    );

    return AdminSettlementItemMapper.toModels(response);
  }

  // ===========================================================================
  // Commands
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // Create
  // ---------------------------------------------------------------------------

  /**
   * Creates a Financial Settlement.
   */
  public async create(
    request: CreateAdminSettlementRequest,
  ): Promise<AdminSettlement> {
    const response = await authenticatedApiClient.post<
      AdminSettlement
    >(
      ADMIN_SETTLEMENT_ENDPOINTS.collection(),
      request,
    );

    return AdminSettlementMapper.toModel(response);
  }

  // ---------------------------------------------------------------------------
  // Process
  // ---------------------------------------------------------------------------

  /**
   * Begins processing of a Financial Settlement.
   */
  public async process(
    settlementPublicId: string,
    request: ProcessAdminSettlementRequest,
  ): Promise<AdminSettlement> {
    const response = await authenticatedApiClient.post<
      AdminSettlement
    >(
      ADMIN_SETTLEMENT_ENDPOINTS.process(settlementPublicId),
      request,
    );

    return AdminSettlementMapper.toModel(response);
  }

  // ---------------------------------------------------------------------------
  // Allocate Item
  // ---------------------------------------------------------------------------

  /**
   * Allocates a Settlement Item.
   */
  public async allocateItem(
    settlementPublicId: string,
    itemPublicId: string,
    request: AllocateAdminSettlementItemRequest,
  ): Promise<AdminSettlement> {
    const response = await authenticatedApiClient.post<
      AdminSettlement
    >(
      ADMIN_SETTLEMENT_ENDPOINTS.allocateItem(
        settlementPublicId,
        itemPublicId,
      ),
      request,
    );

    return AdminSettlementMapper.toModel(response);
  }

  // ---------------------------------------------------------------------------
  // Complete
  // ---------------------------------------------------------------------------

  /**
   * Completes a Financial Settlement.
   */
  public async complete(
    settlementPublicId: string,
    request: CompleteAdminSettlementRequest,
  ): Promise<AdminSettlement> {
    const response = await authenticatedApiClient.post<
      AdminSettlement
    >(
      ADMIN_SETTLEMENT_ENDPOINTS.complete(settlementPublicId),
      request,
    );

    return AdminSettlementMapper.toModel(response);
  }

  // ---------------------------------------------------------------------------
  // Fail
  // ---------------------------------------------------------------------------

  /**
   * Marks a Financial Settlement as failed.
   */
  public async fail(
    settlementPublicId: string,
    request: FailAdminSettlementRequest,
  ): Promise<AdminSettlement> {
    const response = await authenticatedApiClient.post<
      AdminSettlement
    >(
      ADMIN_SETTLEMENT_ENDPOINTS.fail(settlementPublicId),
      request,
    );

    return AdminSettlementMapper.toModel(response);
  }

  // ---------------------------------------------------------------------------
  // Cancel
  // ---------------------------------------------------------------------------

  /**
   * Cancels a Financial Settlement.
   */
  public async cancel(
    settlementPublicId: string,
    request: CancelAdminSettlementRequest,
  ): Promise<AdminSettlement> {
    const response = await authenticatedApiClient.post<
      AdminSettlement
    >(
      ADMIN_SETTLEMENT_ENDPOINTS.cancel(settlementPublicId),
      request,
    );

    return AdminSettlementMapper.toModel(response);
  }
}

// -----------------------------------------------------------------------------
// Shared Instance
// -----------------------------------------------------------------------------

/**
 * Shared Financial Settlement API adapter.
 *
 * Feature hooks should import this instance instead of constructing
 * additional API clients.
 */
export const adminSettlementsApi = new AdminSettlementsApi();

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default adminSettlementsApi;