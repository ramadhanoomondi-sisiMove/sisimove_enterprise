
/**
 * sisiMove — Admin Platform Ownership Query Keys
 *
 * Hierarchical React Query keys for ownership resources.
 *
 * Invalidation hierarchy:
 *
 * admin-platform-ownership
 *   ├── ownership
 *   ├── owner
 *   ├── status
 *   ├── change-requests
 *   │    ├── lists
 *   │    └── detail
 *   └── audit-events
 */

export const ADMIN_PLATFORM_OWNERSHIP_QUERY_ROOT = [
  'admin-platform-ownership',
] as const;

export const adminPlatformOwnershipQueryKeys = {
  all: ADMIN_PLATFORM_OWNERSHIP_QUERY_ROOT,

  // ---------------------------------------------------------------------------
  // Ownership aggregate
  // ---------------------------------------------------------------------------

  ownership: () =>
    [...ADMIN_PLATFORM_OWNERSHIP_QUERY_ROOT, 'ownership'] as const,

  // ---------------------------------------------------------------------------
  // Owner
  // ---------------------------------------------------------------------------

  owner: () =>
    [...ADMIN_PLATFORM_OWNERSHIP_QUERY_ROOT, 'owner'] as const,

  // ---------------------------------------------------------------------------
  // Status
  // ---------------------------------------------------------------------------

  status: () =>
    [...ADMIN_PLATFORM_OWNERSHIP_QUERY_ROOT, 'status'] as const,

  // ---------------------------------------------------------------------------
  // Change requests
  // ---------------------------------------------------------------------------

  changeRequests: () =>
    [...ADMIN_PLATFORM_OWNERSHIP_QUERY_ROOT, 'change-requests'] as const,

  changeRequestLists: () =>
    [
      ...ADMIN_PLATFORM_OWNERSHIP_QUERY_ROOT,
      'change-requests',
      'list',
    ] as const,

  changeRequestList: () =>
    [
      ...ADMIN_PLATFORM_OWNERSHIP_QUERY_ROOT,
      'change-requests',
      'list',
      'all',
    ] as const,

  changeRequestDetail: (publicId: string) =>
    [
      ...ADMIN_PLATFORM_OWNERSHIP_QUERY_ROOT,
      'change-requests',
      'detail',
      publicId,
    ] as const,

  // ---------------------------------------------------------------------------
  // Audit events
  // ---------------------------------------------------------------------------

  auditEvents: () =>
    [...ADMIN_PLATFORM_OWNERSHIP_QUERY_ROOT, 'audit-events'] as const,

  auditEventList: () =>
    [
      ...ADMIN_PLATFORM_OWNERSHIP_QUERY_ROOT,
      'audit-events',
      'list',
    ] as const,
} as const;
