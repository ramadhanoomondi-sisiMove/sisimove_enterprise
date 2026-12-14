
export type {
  AdminPlatformOwnerModel,
} from './admin-platform-owner.model';

export type {
  AdminPlatformOwnershipModel,
} from './admin-platform-ownership.model';

export type {
  AdminPlatformOwnershipStatusModel,
} from './admin-platform-ownership-status.model';

export type {
  AdminPlatformOwnershipChangeRequestModel,
} from './admin-platform-ownership-change-request.model';

export type {
  AdminPlatformOwnershipAuditEventModel,
} from './admin-platform-ownership-audit-event.model';

// Enums and enum utilities
export {
  AdminPlatformOwnershipChangeRequestStatus,
  ADMIN_PLATFORM_OWNERSHIP_TERMINAL_STATUSES,
  isAdminPlatformOwnershipTerminalStatus,
  isAdminPlatformOwnershipChangeRequestPending,
  isAdminPlatformOwnershipChangeRequestApproved,
  AdminPlatformOwnershipAuditEventType,
} from './enums';
