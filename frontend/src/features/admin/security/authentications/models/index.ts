// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Models
// -----------------------------------------------------------------------------
//
// Public exports for the Authentication feature model layer.
//
// Import Authentication models through this barrel instead of reaching into
// individual model files from outside this directory.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Enums
// -----------------------------------------------------------------------------

export {
  ADMIN_AUTHENTICATION_STATUSES,
  ADMIN_AUTHENTICATION_SORT_DIRECTIONS,
  ADMIN_AUTHENTICATION_SORT_FIELDS,
} from './admin-authentication.enums';

export type {
  AdminAuthenticationStatus,
  AdminAuthenticationSortDirection,
  AdminAuthenticationSortField,
} from './admin-authentication.enums';

// -----------------------------------------------------------------------------
// Authentication
// -----------------------------------------------------------------------------

export type {
  AdminAuthentication,
} from './admin-authentication.model';

// -----------------------------------------------------------------------------
// Filters
// -----------------------------------------------------------------------------

export {
  EMPTY_ADMIN_AUTHENTICATION_FILTERS,
} from './admin-authentication-filters.model';

export type {
  AdminAuthenticationFilters,
} from './admin-authentication-filters.model';

// -----------------------------------------------------------------------------
// Query
// -----------------------------------------------------------------------------

export {
  DEFAULT_ADMIN_AUTHENTICATION_QUERY,
} from './admin-authentication-query.model';

export type {
  AdminAuthenticationQuery,
} from './admin-authentication-query.model';

// -----------------------------------------------------------------------------
// Pagination
// -----------------------------------------------------------------------------

export type {
  AdminAuthenticationPage,
  AdminAuthenticationPageInfo,
} from './admin-authentication-page.model';

// -----------------------------------------------------------------------------
// Overview
// -----------------------------------------------------------------------------

export type {
  AdminAuthenticationOverview,
  AdminAuthenticationStatusCounts,
} from './admin-authentication-overview.model';

// -----------------------------------------------------------------------------
// Operations
// -----------------------------------------------------------------------------

export type {
  AdminAuthenticationOperation,
  AdminAuthenticationOperationPermission,
  AdminAuthenticationOperationRequests,
  AdminAuthenticationOperationResult,
  AdminAuthenticationOperationFeedback,
  AdminAuthenticationOperationFeedbackState,
  AdminLockAuthenticationRequest,
  AdminUnlockAuthenticationRequest,
  AdminDisableAuthenticationRequest,
} from './admin-authentication-operations.model';