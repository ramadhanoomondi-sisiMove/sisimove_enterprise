
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Financial Disbursements API
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Execute authenticated financial disbursement API requests.
 * - Retrieve paginated financial disbursement collections.
 * - Retrieve individual financial disbursements.
 * - Retrieve attempts belonging to a disbursement.
 * - Create financial disbursements.
 * - Execute supported disbursement lifecycle operations.
 * - Map API responses into feature models.
 *
 * Architecture:
 * - Authentication is delegated to authenticatedApiClient.
 * - Endpoint definitions are centralized in admin-disbursements.endpoints.
 * - Response mapping is delegated to the disbursement mappers.
 * - TanStack Query and mutation state belong to feature hooks.
 * - UI concerns do not belong in this API adapter.
 *
 * Backend boundary:
 * - Collection filtering, sorting and pagination are server-side.
 * - Only supported backend query parameters are transmitted.
 * - Lifecycle eligibility and authorization remain backend responsibilities.
 * -----------------------------------------------------------------------------
 */

import { authenticatedApiClient } from '@/features/authentication/http/authenticated-api-client';

import {
  AdminDisbursementAttemptMapper,
  AdminDisbursementMapper,
} from '../mappers';

import {
  ADMIN_DISBURSEMENTS_ENDPOINTS,
} from './admin-disbursements.endpoints';

import type {
  AdminDisbursement,
  AdminDisbursementAttempt,
  AdminDisbursementPage,
  AdminDisbursementQuery,
  CancelAdminDisbursementRequest,
  CompleteAdminDisbursementRequest,
  CreateAdminDisbursementRequest,
  FailAdminDisbursementRequest,
  ProcessAdminDisbursementRequest,
} from '../models';

// =============================================================================
// Query Parameter Serialization
// =============================================================================

/**
 * Converts the frontend collection query into supported backend query
 * parameters.
 *
 * Frontend-only filters such as search and destinationTypes are deliberately
 * excluded because they are not part of the backend collection contract.
 */
const toCollectionQueryString = (
  query: AdminDisbursementQuery,
): string => {
  const params = new URLSearchParams();

  if (query.statuses?.length) {
    params.set('statuses', query.statuses.join(','));
  }

  if (query.sourceAccountPublicId) {
    params.set(
      'sourceAccountPublicId',
      query.sourceAccountPublicId,
    );
  }

  if (query.referenceType) {
    params.set('referenceType', query.referenceType);
  }

  if (query.referencePublicId) {
    params.set('referencePublicId', query.referencePublicId);
  }

  if (query.requestedFrom) {
    params.set('requestedFrom', query.requestedFrom);
  }

  if (query.requestedTo) {
    params.set('requestedTo', query.requestedTo);
  }

  params.set('skip', String(query.skip));
  params.set('take', String(query.take));
  params.set('sortBy', query.sortBy);
  params.set('sortDirection', query.sortDirection);

  return params.toString();
};

// =============================================================================
// API
// =============================================================================

/**
 * Authenticated API adapter for financial disbursements.
 *
 * This class is the feature-level HTTP boundary. It delegates authentication
 * and request execution to the shared authenticated API client.
 */
export class AdminDisbursementsApi {
  // ===========================================================================
  // Collection
  // ===========================================================================

  /**
   * Retrieve a paginated collection of financial disbursements.
   *
   * Filtering, sorting and pagination are performed by the backend.
   */
  public async getAll(
    query: AdminDisbursementQuery,
  ): Promise<AdminDisbursementPage> {
    const queryString = toCollectionQueryString(query);

    const endpoint = queryString
      ? `${ADMIN_DISBURSEMENTS_ENDPOINTS.collection}?${queryString}`
      : ADMIN_DISBURSEMENTS_ENDPOINTS.collection;

    const response = await authenticatedApiClient.get<AdminDisbursementPage>(
      endpoint,
    );

    return AdminDisbursementMapper.toPage(response);
  }

  // ===========================================================================
  // Details
  // ===========================================================================

  /**
   * Retrieve a financial disbursement by its public identity.
   */
  public async getByPublicId(
    disbursementPublicId: string,
  ): Promise<AdminDisbursement> {
    const response = await authenticatedApiClient.get<AdminDisbursement>(
      ADMIN_DISBURSEMENTS_ENDPOINTS.details(disbursementPublicId),
    );

    return AdminDisbursementMapper.toModel(response);
  }

  // ===========================================================================
  // Attempts
  // ===========================================================================

  /**
   * Retrieve the attempts belonging to a financial disbursement.
   *
   * Attempts are retrieved through their owning disbursement. This adapter
   * does not introduce an independent attempt resource or lifecycle API.
   */
  public async getAttempts(
    disbursementPublicId: string,
  ): Promise<readonly AdminDisbursementAttempt[]> {
    const response = await authenticatedApiClient.get<
      readonly AdminDisbursementAttempt[]
    >(
      ADMIN_DISBURSEMENTS_ENDPOINTS.attempts(disbursementPublicId),
    );

    return AdminDisbursementAttemptMapper.toModels(response);
  }

  // ===========================================================================
  // Create
  // ===========================================================================

  /**
   * Create a financial disbursement.
   *
   * The request shape follows the backend create DTO:
   * - sourceAccountPublicId
   * - currency
   * - amount
   * - optional referenceType and referencePublicId
   * - destinationType
   * - destinationValue
   */
  public async create(
    request: CreateAdminDisbursementRequest,
  ): Promise<AdminDisbursement> {
    const response = await authenticatedApiClient.post<AdminDisbursement>(
      ADMIN_DISBURSEMENTS_ENDPOINTS.create,
      request,
    );

    return AdminDisbursementMapper.toModel(response);
  }

  // ===========================================================================
  // Process
  // ===========================================================================

  /**
   * Request processing of a financial disbursement.
   */
  public async process(
    request: ProcessAdminDisbursementRequest,
  ): Promise<AdminDisbursement> {
    const response = await authenticatedApiClient.post<AdminDisbursement>(
      ADMIN_DISBURSEMENTS_ENDPOINTS.process,
      request,
    );

    return AdminDisbursementMapper.toModel(response);
  }

  // ===========================================================================
  // Complete
  // ===========================================================================

  /**
   * Mark a financial disbursement as completed.
   */
  public async complete(
    request: CompleteAdminDisbursementRequest,
  ): Promise<AdminDisbursement> {
    const response = await authenticatedApiClient.post<AdminDisbursement>(
      ADMIN_DISBURSEMENTS_ENDPOINTS.complete,
      request,
    );

    return AdminDisbursementMapper.toModel(response);
  }

  // ===========================================================================
  // Fail
  // ===========================================================================

  /**
   * Mark a financial disbursement as failed.
   *
   * The failure reason is supplied by the caller and passed to the backend.
   */
  public async fail(
    request: FailAdminDisbursementRequest,
  ): Promise<AdminDisbursement> {
    const response = await authenticatedApiClient.post<AdminDisbursement>(
      ADMIN_DISBURSEMENTS_ENDPOINTS.fail,
      request,
    );

    return AdminDisbursementMapper.toModel(response);
  }

  // ===========================================================================
  // Cancel
  // ===========================================================================

  /**
   * Cancel a financial disbursement.
   */
  public async cancel(
    request: CancelAdminDisbursementRequest,
  ): Promise<AdminDisbursement> {
    const response = await authenticatedApiClient.post<AdminDisbursement>(
      ADMIN_DISBURSEMENTS_ENDPOINTS.cancel,
      request,
    );

    return AdminDisbursementMapper.toModel(response);
  }
}

// =============================================================================
// Shared Instance
// =============================================================================

/**
 * Shared financial disbursements API adapter.
 *
 * Feature hooks should import this instance rather than constructing their
 * own API adapter.
 */
export const adminDisbursementsApi = new AdminDisbursementsApi();
