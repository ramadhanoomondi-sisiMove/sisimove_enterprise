/**
 * Filters supported by GET /roles.
 *
 * All properties are optional.
 * No pagination or free-text search is supported by the endpoint.
 */
export interface AdminRoleFilters {
  isActive?: boolean;
  isSystem?: boolean;
  assignable?: boolean;
  orderByDisplayOrder?: boolean;
}