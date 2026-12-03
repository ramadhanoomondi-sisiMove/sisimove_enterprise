
import type { AdminSession } from './admin-session.model';

/**
 * Client-side Session directory pagination state.
 *
 * The backend currently returns SessionResponse[] without pagination
 * metadata. Pagination is therefore performed in the frontend.
 */
export interface AdminSessionPage {
  readonly items: readonly AdminSession[];

  readonly totalItems: number;

  readonly page: number;

  readonly pageSize: number;

  readonly totalPages: number;
}

/**
 * Parameters used to construct a client-side Session page.
 */
export interface AdminSessionPageParams {
  readonly items: readonly AdminSession[];

  readonly page: number;

  readonly pageSize: number;
}

/**
 * Pagination controls state.
 */
export interface AdminSessionPagination {
  readonly page: number;

  readonly pageSize: number;
}
