// -----------------------------------------------------------------------------
// Admin — Device Model
// -----------------------------------------------------------------------------
//
// Frontend representation of the Device administration resource.
//
// Source:
// DeviceResponseMapper
//
// Security:
// - Never expose Device fingerprint.
// - Never expose internal persistence identifiers.
// - Use Device public identifiers for resource references.
// -----------------------------------------------------------------------------

import type {
  AdminDeviceStatus,
  AdminDeviceTrustLevel,
  AdminDeviceType,
} from './admin-device.enums';

// =============================================================================
// Device Model
// =============================================================================

export interface AdminDevice {
  // ---------------------------------------------------------------------------
  // Device Identity
  // ---------------------------------------------------------------------------

  readonly publicId: string;

  readonly identityPublicId: string;

  // ---------------------------------------------------------------------------
  // Lifecycle
  // ---------------------------------------------------------------------------

  readonly status: AdminDeviceStatus;

  // ---------------------------------------------------------------------------
  // Trust
  // ---------------------------------------------------------------------------

  readonly trustLevel: AdminDeviceTrustLevel;

  readonly trustedAt?: Date;

  // ---------------------------------------------------------------------------
  // Device Metadata
  // ---------------------------------------------------------------------------

  readonly name?: string;

  readonly platform?: string;

  readonly operatingSystem?: string;

  readonly operatingSystemVersion?: string;

  readonly browser?: string;

  readonly browserVersion?: string;

  readonly deviceType: AdminDeviceType;

  // ---------------------------------------------------------------------------
  // Activity
  // ---------------------------------------------------------------------------

  readonly lastSeenAt?: Date;

  // ---------------------------------------------------------------------------
  // Revocation
  // ---------------------------------------------------------------------------

  readonly revokedAt?: Date;

  // ---------------------------------------------------------------------------
  // Audit
  // ---------------------------------------------------------------------------

  readonly createdAt: Date;

  readonly updatedAt: Date;
}

// =============================================================================
// API Response
// =============================================================================

/**
 * Raw Device response received from the backend.
 *
 * Dates are ISO strings when serialized over HTTP.
 *
 * The mapper converts these values into Date instances.
 */
export interface AdminDeviceApiResponse {
  readonly publicId: string;

  readonly identityPublicId: string;

  readonly status: AdminDeviceStatus;

  readonly trustLevel: AdminDeviceTrustLevel;

  readonly trustedAt?: string | null;

  readonly name?: string | null;

  readonly platform?: string | null;

  readonly operatingSystem?: string | null;

  readonly operatingSystemVersion?: string | null;

  readonly browser?: string | null;

  readonly browserVersion?: string | null;

  readonly deviceType: AdminDeviceType;

  readonly lastSeenAt?: string | null;

  readonly revokedAt?: string | null;

  readonly createdAt: string;

  readonly updatedAt: string;
}

// =============================================================================
// Device Collection
// =============================================================================

export type AdminDeviceCollection = readonly AdminDevice[];

// =============================================================================
// Device Lookup
// =============================================================================

export interface AdminDeviceReference {
  readonly publicId: string;
}