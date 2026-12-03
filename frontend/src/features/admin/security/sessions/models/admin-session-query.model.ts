
/**
 * Query parameters supported by GET /sessions.
 *
 * The backend controller currently supports only identityPublicId.
 * Do not add pagination, search, status, device, or date parameters
 * here unless the backend query DTO and handler are extended.
 */
export interface AdminSessionQuery {
  readonly identityPublicId?: string;
}

/**
 * Query parameters supported by GET /sessions/active.
 *
 * The authenticated identity is resolved by the backend from the
 * authenticated principal. The client does not supply an identity ID.
 */
export type AdminActiveSessionsQuery = Record<string, never>;

/**
 * Query parameters for retrieving an individual Session.
 *
 * The public ID is supplied as a route parameter, not a query string.
 */
export interface AdminSessionDetailQuery {
  readonly sessionPublicId: string;
}
