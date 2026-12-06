const ROLE_PERMISSIONS_BASE_PATH = '/role-permissions';

export const ADMIN_ROLE_PERMISSIONS_ENDPOINTS = {
  COLLECTION: ROLE_PERMISSIONS_BASE_PATH,

  DETAIL: (rolePermissionPublicId: string) =>
    `${ROLE_PERMISSIONS_BASE_PATH}/${encodeURIComponent(rolePermissionPublicId)}`,

  ASSIGN: ROLE_PERMISSIONS_BASE_PATH,

  REVOKE: (rolePermissionPublicId: string) =>
    `${ROLE_PERMISSIONS_BASE_PATH}/${encodeURIComponent(rolePermissionPublicId)}/revoke`,
} as const;