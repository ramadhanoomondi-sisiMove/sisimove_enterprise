
import type {
  AdminSessionRevocationReason,
  AdminSessionStatus,
} from './admin-session.enums';

/**
 * Session response model.
 *
 * Mirrors the backend SessionResponse contract.
 *
 * Dates are represented as ISO-compatible strings because this model
 * represents data received through the HTTP API.
 *
 * Internal persistence identifiers and refresh-token credentials
 * are intentionally excluded.
 */
export interface AdminSession {
  readonly publicId: string;

  /**
   * Opaque reference to the Identity aggregate.
   */
  readonly identityPublicId: string;

  /**
   * Optional opaque reference to the Device aggregate.
   */
  readonly devicePublicId?: string;

  readonly status: AdminSessionStatus;

  /**
   * Identifies the refresh-token family.
   */
  readonly tokenFamilyPublicId: string;

  /**
   * Optional reference to the session that replaced this session.
   */
  readonly replacedBySessionPublicId?: string;

  /**
   * Session network and client context.
   */
  readonly ipAddress?: string;
  readonly userAgent?: string;
  readonly countryCode?: string;
  readonly city?: string;

  /**
   * Session lifecycle timestamps.
   */
  readonly authenticatedAt: string;
  readonly lastActivityAt: string;
  readonly expiresAt: string;

  /**
   * Revocation information.
   */
  readonly revokedAt?: string;
  readonly revokedReason?: AdminSessionRevocationReason;

  /**
   * Audit timestamps.
   */
  readonly createdAt: string;
  readonly updatedAt: string;
}

/**
 * Public identifier type used by Session feature boundaries.
 */
export type AdminSessionPublicId = AdminSession['publicId'];

/**
 * Identity public identifier used by Session feature boundaries.
 */
export type AdminSessionIdentityPublicId = AdminSession['identityPublicId'];

/**
 * Device public identifier used by Session feature boundaries.
 */
export type AdminSessionDevicePublicId = NonNullable<
  AdminSession['devicePublicId']
>;
