
import type { AdminSessionStatus } from './admin-session.enums';

/**
 * Client-side Session directory filters.
 *
 * These filters are applied to the sessions returned by the API.
 * They are not backend query parameters unless explicitly supported
 * by a future backend contract.
 */
export interface AdminSessionFilters {
  readonly search: string;

  readonly status: AdminSessionStatus | 'ALL';

  readonly identityPublicId: string;

  readonly devicePublicId: string;

  readonly countryCode: string;

  readonly city: string;

  readonly fromDate: string;

  readonly toDate: string;
}

/**
 * Initial Session directory filter state.
 */
export const ADMIN_SESSION_FILTERS_INITIAL_STATE: AdminSessionFilters = {
  search: '',
  status: 'ALL',
  identityPublicId: '',
  devicePublicId: '',
  countryCode: '',
  city: '',
  fromDate: '',
  toDate: '',
};

/**
 * Partial filter updates.
 */
export type AdminSessionFiltersUpdate = Partial<AdminSessionFilters>;
