
// -----------------------------------------------------------------------------
// sisiMove Admin — Sessions API
// -----------------------------------------------------------------------------
//
// Administrative API adapter for Session operations.
//
// Responsibilities:
//
// - Execute authenticated Session API requests.
// - Use the canonical Sessions endpoint definitions.
// - Preserve the backend request and response contracts.
// - Expose typed methods to the Sessions feature.
//
// Non-responsibilities:
//
// - Authentication token management.
// - Direct authSessionStorage access.
// - Session lifecycle calculations.
// - Client-side filtering and pagination.
// - Identity or Device resolution.
// - Session creation through authentication workflows.
// - User logout or refresh-token operations.
//
// Architectural boundary:
//
//   Sessions Feature
//          │
//          ▼
//   AdminSessionsApi
//          │
//          ▼
//   AuthenticatedApiClient
//          │
//          ▼
//   Foundation ApiClient
//          │
//          ▼
//   SisiMove API
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Authenticated HTTP Client
// -----------------------------------------------------------------------------

import {
  authenticatedApiClient,
} from '@/features/authentication/http/authenticated-api-client';

// -----------------------------------------------------------------------------
// Endpoints
// -----------------------------------------------------------------------------

import {
  ADMIN_SESSIONS_ENDPOINTS,
} from './admin-sessions.endpoints';

// -----------------------------------------------------------------------------
// Models
// -----------------------------------------------------------------------------

import type {
  AdminSession,
} from '../models/admin-session.model';

import type {
  AdminSessionQuery,
} from '../models/admin-session-query.model';

import type {
  AdminRevokeSessionRequest,
  AdminExpireSessionRequest,
} from '../models/admin-session-operations.model';

// =============================================================================
// API
// =============================================================================

export class AdminSessionsApi {
  // ===========================================================================
  // Session Directory
  // ===========================================================================

  /**
   * Retrieves Sessions.
   *
   * The backend currently supports only the optional identityPublicId
   * query parameter on this endpoint.
   *
   * Additional directory filtering and pagination are client-side concerns.
   */
  public async getSessions(
    query: AdminSessionQuery = {},
  ): Promise<AdminSession[]> {
    const searchParams = new URLSearchParams();

    if (query.identityPublicId) {
      searchParams.set(
        'identityPublicId',
        query.identityPublicId,
      );
    }

    const queryString = searchParams.toString();

    const path = queryString
      ? `${ADMIN_SESSIONS_ENDPOINTS.collection}?${queryString}`
      : ADMIN_SESSIONS_ENDPOINTS.collection;

    return authenticatedApiClient.get<AdminSession[]>(
      path,
    );
  }

  // ===========================================================================
  // Active Sessions
  // ===========================================================================

  /**
   * Retrieves active Sessions belonging to the authenticated identity.
   *
   * The backend derives the identity from the authenticated request.
   * No identity query parameter is supplied.
   */
  public async getActiveSessions(): Promise<AdminSession[]> {
    return authenticatedApiClient.get<AdminSession[]>(
      ADMIN_SESSIONS_ENDPOINTS.active,
    );
  }

  // ===========================================================================
  // Single Session
  // ===========================================================================

  /**
   * Retrieves a Session by its public identifier.
   *
   * The backend may return null when the requested Session does not exist.
   */
  public async getSession(
    sessionPublicId: string,
  ): Promise<AdminSession | null> {
    return authenticatedApiClient.get<AdminSession | null>(
      ADMIN_SESSIONS_ENDPOINTS.detail(sessionPublicId),
    );
  }

  // ===========================================================================
  // Revoke Session
  // ===========================================================================

  /**
   * Revokes a Session.
   *
   * The request body follows the backend revoke operation contract.
   */
  public async revokeSession(
    sessionPublicId: string,
    request: AdminRevokeSessionRequest,
  ): Promise<AdminSession> {
    return authenticatedApiClient.patch<AdminSession>(
      ADMIN_SESSIONS_ENDPOINTS.revoke(sessionPublicId),
      request,
    );
  }

  // ===========================================================================
  // Expire Session
  // ===========================================================================

  /**
   * Expires a Session.
   *
   * The request body follows the backend expire operation contract.
   */
  public async expireSession(
    sessionPublicId: string,
    request: AdminExpireSessionRequest,
  ): Promise<AdminSession> {
    return authenticatedApiClient.patch<AdminSession>(
      ADMIN_SESSIONS_ENDPOINTS.expire(sessionPublicId),
      request,
    );
  }
}

// =============================================================================
// Shared Instance
// =============================================================================

/**
 * Shared Sessions API adapter.
 *
 * Feature hooks should use this instance rather than constructing their
 * own API adapter.
 */
export const adminSessionsApi = new AdminSessionsApi();

// =============================================================================
// Default Export
// =============================================================================

export default adminSessionsApi;
