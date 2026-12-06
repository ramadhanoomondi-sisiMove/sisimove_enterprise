
// -----------------------------------------------------------------------------
// sisiMove Admin — Identities API
// -----------------------------------------------------------------------------
//
// Authenticated HTTP adapter for Identity management.
//
// Responsibilities:
// - Execute authenticated Identity API requests.
// - Keep endpoint paths out of feature hooks and UI components.
// - Map backend responses into AdminIdentity models.
// - Preserve the backend request and response contract.
//
// Non-responsibilities:
// - Authentication session management.
// - Permission enforcement.
// - Identity lifecycle policy.
// - Frontend filtering and pagination.
// - Direct persistence access.
// -----------------------------------------------------------------------------

import { authenticatedApiClient } from '@/features/authentication/http/authenticated-api-client';

import {
  AdminIdentityMapper,
  AdminIdentityRoleMapper,
} from '../mappers';

import type { AdminIdentity } from '../models/admin-identity.model';

import type {
  AdminIdentityPage,
} from '../models/admin-identity-page.model';

import type {
  AdminIdentityQuery,
} from '../models/admin-identity-query.model';

import type {
  AdminIdentityRole,
} from '../models/admin-identity-role.model';

import type {
  AdminIdentityAssignRoleRequest,
  AdminIdentityRevokeRoleRequest,
} from '../models/admin-identity-role-operations.model';

import type {
  AdminIdentityChangeEmailRequest,
  AdminIdentityChangePhoneNumberRequest,
} from '../models/admin-identity-operations.model';

import { ADMIN_IDENTITIES_ENDPOINTS } from './admin-identities.endpoints';

// =============================================================================
// Query Serialization
// =============================================================================

function buildIdentityDirectoryUrl(
  endpoint: string,
  query: AdminIdentityQuery,
): string {
  const params = new URLSearchParams();

  if (query.page !== undefined) {
    params.set('page', String(query.page));
  }

  if (query.pageSize !== undefined) {
    params.set('pageSize', String(query.pageSize));
  }

  if (query.search?.trim()) {
    params.set('search', query.search.trim());
  }

  if (query.status !== undefined) {
    params.set('status', query.status);
  }

  if (query.rolePublicId?.trim()) {
    params.set('rolePublicId', query.rolePublicId.trim());
  }

  if (query.createdFrom) {
    params.set('createdFrom', query.createdFrom);
  }

  if (query.createdTo) {
    params.set('createdTo', query.createdTo);
  }

  if (query.sortBy !== undefined) {
    params.set('sortBy', query.sortBy);
  }

  if (query.sortDirection !== undefined) {
    params.set('sortDirection', query.sortDirection);
  }

  const queryString = params.toString();

  return queryString
    ? `${endpoint}?${queryString}`
    : endpoint;
}

// =============================================================================
// API
// =============================================================================

export class AdminIdentitiesApi {
  // ===========================================================================
  // Queries
  // ===========================================================================

  /**
   * GET /identities
   *
   * Returns the filtered, sorted and paginated Identity directory.
   */
  public async getIdentities(
    query: AdminIdentityQuery = {},
  ): Promise<AdminIdentityPage> {
    const url = buildIdentityDirectoryUrl(
      ADMIN_IDENTITIES_ENDPOINTS.COLLECTION,
      query,
    );

    const response =
      await authenticatedApiClient.get<AdminIdentityPage>(url);

    return {
      ...response,
      items: AdminIdentityMapper.toModels(response.items),
    };
  }

  /**
   * GET /identities/count
   *
   * Returns the total Identity count as a number.
   */
  public async getIdentityCount(): Promise<number> {
    return authenticatedApiClient.get<number>(
      ADMIN_IDENTITIES_ENDPOINTS.COUNT,
    );
  }

  /**
   * GET /identities/:identityPublicId
   */
  public async getIdentity(
    identityPublicId: string,
  ): Promise<AdminIdentity> {
    const response =
      await authenticatedApiClient.get<AdminIdentity>(
        ADMIN_IDENTITIES_ENDPOINTS.DETAIL(identityPublicId),
      );

    return AdminIdentityMapper.toModel(response);
  }

  /**
   * GET /identities/:identityPublicId/roles
   */
  public async getIdentityRoles(
    identityPublicId: string,
  ): Promise<AdminIdentityRole[]> {
    const response =
      await authenticatedApiClient.get<AdminIdentityRole[]>(
        ADMIN_IDENTITIES_ENDPOINTS.ROLES(identityPublicId),
      );

    return AdminIdentityRoleMapper.toModels(response);
  }

  // ===========================================================================
  // Commands
  // ===========================================================================

  /**
   * PATCH /identities/:identityPublicId/activate
   */
  public async activateIdentity(
    identityPublicId: string,
  ): Promise<AdminIdentity> {
    const response =
      await authenticatedApiClient.patch<AdminIdentity>(
        ADMIN_IDENTITIES_ENDPOINTS.ACTIVATE(identityPublicId),
      );

    return AdminIdentityMapper.toModel(response);
  }

  /**
   * PATCH /identities/:identityPublicId/suspend
   */
  public async suspendIdentity(
    identityPublicId: string,
  ): Promise<AdminIdentity> {
    const response =
      await authenticatedApiClient.patch<AdminIdentity>(
        ADMIN_IDENTITIES_ENDPOINTS.SUSPEND(identityPublicId),
      );

    return AdminIdentityMapper.toModel(response);
  }

  /**
   * PATCH /identities/:identityPublicId/close
   */
  public async closeIdentity(
    identityPublicId: string,
  ): Promise<AdminIdentity> {
    const response =
      await authenticatedApiClient.patch<AdminIdentity>(
        ADMIN_IDENTITIES_ENDPOINTS.CLOSE(identityPublicId),
      );

    return AdminIdentityMapper.toModel(response);
  }

  /**
   * PATCH /identities/:identityPublicId/email
   */
  public async changeIdentityEmail(
    identityPublicId: string,
    request: AdminIdentityChangeEmailRequest,
  ): Promise<AdminIdentity> {
    const response =
      await authenticatedApiClient.patch<AdminIdentity>(
        ADMIN_IDENTITIES_ENDPOINTS.CHANGE_EMAIL(identityPublicId),
        request,
      );

    return AdminIdentityMapper.toModel(response);
  }

  /**
   * PATCH /identities/:identityPublicId/phone-number
   */
  public async changeIdentityPhoneNumber(
    identityPublicId: string,
    request: AdminIdentityChangePhoneNumberRequest,
  ): Promise<AdminIdentity> {
    const response =
      await authenticatedApiClient.patch<AdminIdentity>(
        ADMIN_IDENTITIES_ENDPOINTS.CHANGE_PHONE_NUMBER(identityPublicId),
        request,
      );

    return AdminIdentityMapper.toModel(response);
  }

  /**
   * POST /identities/:identityPublicId/roles
   */
  public async assignIdentityRole(
    identityPublicId: string,
    request: AdminIdentityAssignRoleRequest,
  ): Promise<AdminIdentityRole> {
    const response =
      await authenticatedApiClient.post<AdminIdentityRole>(
        ADMIN_IDENTITIES_ENDPOINTS.ASSIGN_ROLE(identityPublicId),
        request,
      );

    return AdminIdentityRoleMapper.toModel(response);
  }

  /**
   * PATCH /identities/:identityPublicId/roles/:rolePublicId/revoke
   */
  public async revokeIdentityRole(
    identityPublicId: string,
    rolePublicId: string,
    request: AdminIdentityRevokeRoleRequest,
  ): Promise<AdminIdentity> {
    const response =
      await authenticatedApiClient.patch<AdminIdentity>(
        ADMIN_IDENTITIES_ENDPOINTS.REVOKE_ROLE(
          identityPublicId,
          rolePublicId,
        ),
        request,
      );

    return AdminIdentityMapper.toModel(response);
  }
}

// =============================================================================
// Shared Instance
// =============================================================================

export const adminIdentitiesApi = new AdminIdentitiesApi();

export default adminIdentitiesApi;
