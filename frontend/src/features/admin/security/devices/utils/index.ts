// -----------------------------------------------------------------------------
// Admin — Device Utilities
// -----------------------------------------------------------------------------

// Device status
export {
  getAdminDeviceStatusLabel,
  getAdminDeviceStatusTone,
  getAdminDeviceStatusPresentation,
  isAdminDeviceActive,
  isAdminDeviceRevoked,
} from './device-status.utils';

export type {
  AdminDeviceStatusTone,
  AdminDeviceStatusPresentation,
} from './device-status.utils';

// Device trust
export {
  getAdminDeviceTrustLabel,
  getAdminDeviceTrustTone,
  getAdminDeviceTrustPresentation,
  isAdminDeviceTrusted,
  isAdminDeviceLowTrust,
} from './device-trust.utils';

export type {
  AdminDeviceTrustTone,
  AdminDeviceTrustPresentation,
} from './device-trust.utils';

// Device type
export {
  getAdminDeviceTypeLabel,
  getAdminDeviceTypeIcon,
  getAdminDeviceTypePresentation,
} from './device-type.utils';

export type {
  AdminDeviceTypeIcon,
  AdminDeviceTypePresentation,
} from './device-type.utils';

// Device metadata
export {
  getAdminDeviceDisplayName,
  getAdminDevicePlatformLabel,
  getAdminDeviceOperatingSystemLabel,
  getAdminDeviceBrowserLabel,
  getAdminDeviceMetadataEntries,
  hasAdminDeviceMetadata,
} from './device-metadata.utils';

export type {
  AdminDeviceMetadataEntry,
} from './device-metadata.utils';