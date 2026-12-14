
import type {
  AdminPlatformOwnershipModel,
  AdminPlatformOwnershipStatusModel,
  AdminPlatformOwnerModel,
  AdminPlatformOwnershipChangeRequestModel,
  AdminPlatformOwnershipAuditEventModel,
} from '../models';

/**
 * API response contracts for platform ownership.
 */

/**
 * Complete ownership aggregate response.
 */
export type AdminPlatformOwnershipResponse =
  AdminPlatformOwnershipModel;

/**
 * Ownership status response.
 */
export type AdminPlatformOwnershipStatusResponse =
  AdminPlatformOwnershipStatusModel;

/**
 * Platform owner response.
 */
export type AdminPlatformOwnerResponse =
  AdminPlatformOwnerModel;

/**
 * Ownership change request response.
 */
export type AdminPlatformOwnershipChangeRequestResponse =
  AdminPlatformOwnershipChangeRequestModel;

/**
 * Ownership audit event response.
 */
export type AdminPlatformOwnershipAuditEventResponse =
  AdminPlatformOwnershipAuditEventModel;

/**
 * Generic paginated ownership response.
 *
 * Use only for endpoints that actually return paginated results.
 */
export interface AdminPlatformOwnershipPaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
