// -----------------------------------------------------------------------------
// Admin — Device Status Utilities
// -----------------------------------------------------------------------------
//
// Provides presentation helpers for device lifecycle status.
// -----------------------------------------------------------------------------

import { AdminDeviceStatus } from '../models/admin-device.enums';

// =============================================================================
// Types
// =============================================================================

export type AdminDeviceStatusTone =
  | 'success'
  | 'danger';

export interface AdminDeviceStatusPresentation {
  readonly label: string;
  readonly tone: AdminDeviceStatusTone;
}

// =============================================================================
// Status Presentation
// =============================================================================

export function getAdminDeviceStatusLabel(
  status: AdminDeviceStatus,
): string {
  switch (status) {
    case AdminDeviceStatus.ACTIVE:
      return 'Active';

    case AdminDeviceStatus.REVOKED:
      return 'Revoked';

    default:
      return 'Unknown';
  }
}

export function getAdminDeviceStatusTone(
  status: AdminDeviceStatus,
): AdminDeviceStatusTone {
  switch (status) {
    case AdminDeviceStatus.ACTIVE:
      return 'success';

    case AdminDeviceStatus.REVOKED:
      return 'danger';

    default:
      return 'danger';
  }
}

export function getAdminDeviceStatusPresentation(
  status: AdminDeviceStatus,
): AdminDeviceStatusPresentation {
  return {
    label: getAdminDeviceStatusLabel(status),
    tone: getAdminDeviceStatusTone(status),
  };
}

export function isAdminDeviceActive(
  status: AdminDeviceStatus,
): boolean {
  return status === AdminDeviceStatus.ACTIVE;
}

export function isAdminDeviceRevoked(
  status: AdminDeviceStatus,
): boolean {
  return status === AdminDeviceStatus.REVOKED;
}