import type { AdminRoleFilters } from '../models/admin-role-filters.model';

const ROLES_BASE_PATH = '/roles';

const buildQueryString = (filters?: AdminRoleFilters): string => {
  if (!filters) {
    return '';
  }

  const params = new URLSearchParams();

  if (filters.isActive !== undefined) {
    params.set('isActive', String(filters.isActive));
  }

  if (filters.isSystem !== undefined) {
    params.set('isSystem', String(filters.isSystem));
  }

  if (filters.assignable !== undefined) {
    params.set('assignable', String(filters.assignable));
  }

  if (filters.orderByDisplayOrder !== undefined) {
    params.set(
      'orderByDisplayOrder',
      String(filters.orderByDisplayOrder),
    );
  }

  const queryString = params.toString();

  return queryString ? `?${queryString}` : '';
};

export const ADMIN_ROLES_ENDPOINTS = {
  COLLECTION: (filters?: AdminRoleFilters) =>
    `${ROLES_BASE_PATH}${buildQueryString(filters)}`,

  DETAIL: (rolePublicId: string) =>
    `${ROLES_BASE_PATH}/${encodeURIComponent(rolePublicId)}`,

  CREATE: ROLES_BASE_PATH,

  ACTIVATE: (rolePublicId: string) =>
    `${ROLES_BASE_PATH}/${encodeURIComponent(rolePublicId)}/activate`,

  DEACTIVATE: (rolePublicId: string) =>
    `${ROLES_BASE_PATH}/${encodeURIComponent(rolePublicId)}/deactivate`,
} as const;