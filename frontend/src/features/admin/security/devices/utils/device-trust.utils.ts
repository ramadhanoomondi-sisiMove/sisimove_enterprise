// -----------------------------------------------------------------------------
// Admin — Device Trust Utilities
// -----------------------------------------------------------------------------
//
// Provides presentation helpers for device trust levels.
// -----------------------------------------------------------------------------

import { AdminDeviceTrustLevel } from '../models/admin-device.enums';

// =============================================================================
// Types
// =============================================================================

export type AdminDeviceTrustTone =
  | 'success'
  | 'warning';

export interface AdminDeviceTrustPresentation {
  readonly label: string;
  readonly tone: AdminDeviceTrustTone;
}

// =============================================================================
// Trust Presentation
// =============================================================================

export function getAdminDeviceTrustLabel(
  trustLevel: AdminDeviceTrustLevel,
): string {
  switch (trustLevel) {
    case AdminDeviceTrustLevel.TRUSTED:
      return 'Trusted';

    case AdminDeviceTrustLevel.LOW:
      return 'Low trust';

    default:
      return 'Unknown';
  }
}

export function getAdminDeviceTrustTone(
  trustLevel: AdminDeviceTrustLevel,
): AdminDeviceTrustTone {
  switch (trustLevel) {
    case AdminDeviceTrustLevel.TRUSTED:
      return 'success';

    case AdminDeviceTrustLevel.LOW:
      return 'warning';

    default:
      return 'warning';
  }
}

export function getAdminDeviceTrustPresentation(
  trustLevel: AdminDeviceTrustLevel,
): AdminDeviceTrustPresentation {
  return {
    label: getAdminDeviceTrustLabel(trustLevel),
    tone: getAdminDeviceTrustTone(trustLevel),
  };
}

export function isAdminDeviceTrusted(
  trustLevel: AdminDeviceTrustLevel,
): boolean {
  return trustLevel === AdminDeviceTrustLevel.TRUSTED;
}

export function isAdminDeviceLowTrust(
  trustLevel: AdminDeviceTrustLevel,
): boolean {
  return trustLevel === AdminDeviceTrustLevel.LOW;
}