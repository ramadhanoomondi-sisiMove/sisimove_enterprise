// -----------------------------------------------------------------------------
// Admin — Device Type Utilities
// -----------------------------------------------------------------------------
//
// Provides presentation helpers for device classification.
// -----------------------------------------------------------------------------

import { AdminDeviceType } from '../models/admin-device.enums';

// =============================================================================
// Types
// =============================================================================

export type AdminDeviceTypeIcon =
  | 'globe'
  | 'smartphone'
  | 'tablet'
  | 'monitor'
  | 'circle-help';

export interface AdminDeviceTypePresentation {
  readonly label: string;
  readonly icon: AdminDeviceTypeIcon;
}

// =============================================================================
// Type Presentation
// =============================================================================

export function getAdminDeviceTypeLabel(
  deviceType: AdminDeviceType,
): string {
  switch (deviceType) {
    case AdminDeviceType.WEB:
      return 'Web';

    case AdminDeviceType.MOBILE:
      return 'Mobile';

    case AdminDeviceType.TABLET:
      return 'Tablet';

    case AdminDeviceType.DESKTOP:
      return 'Desktop';

    case AdminDeviceType.UNKNOWN:
      return 'Unknown';

    default:
      return 'Unknown';
  }
}

export function getAdminDeviceTypeIcon(
  deviceType: AdminDeviceType,
): AdminDeviceTypeIcon {
  switch (deviceType) {
    case AdminDeviceType.WEB:
      return 'globe';

    case AdminDeviceType.MOBILE:
      return 'smartphone';

    case AdminDeviceType.TABLET:
      return 'tablet';

    case AdminDeviceType.DESKTOP:
      return 'monitor';

    case AdminDeviceType.UNKNOWN:
      return 'circle-help';

    default:
      return 'circle-help';
  }
}

export function getAdminDeviceTypePresentation(
  deviceType: AdminDeviceType,
): AdminDeviceTypePresentation {
  return {
    label: getAdminDeviceTypeLabel(deviceType),
    icon: getAdminDeviceTypeIcon(deviceType),
  };
}