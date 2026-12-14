
import type { AdminPlatformOwnerModel } from '../models';

/**
 * Platform owner domain types.
 */

export type AdminPlatformOwner = AdminPlatformOwnerModel;

/**
 * Owner appointment information.
 */
export interface AdminPlatformOwnerAppointment {
  ownerIdentityPublicId: string;
  appointedAt: string;
  appointedByIdentityPublicId?: string;
}

/**
 * Owner identity update information.
 *
 * This describes an identity update within the protected ownership
 * workflow. It does not define an ordinary owner replacement endpoint.
 */
export interface AdminPlatformOwnerIdentityUpdate {
  previousOwnerIdentityPublicId: string;
  newOwnerIdentityPublicId: string;
  reason: string;
}

/**
 * Owner summary for administrative display.
 */
export interface AdminPlatformOwnerSummary {
  ownerPublicId: string;
  ownerIdentityPublicId: string;
  appointedAt: string;
  version: number;
}
