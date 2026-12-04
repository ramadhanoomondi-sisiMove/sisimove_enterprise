// -----------------------------------------------------------------------------
// Admin — Device Metadata Utilities
// -----------------------------------------------------------------------------
//
// Provides helpers for displaying device metadata.
//
// These functions only use metadata exposed by DeviceResponse.
// They must never depend on internal fingerprints or persistence identifiers.
// -----------------------------------------------------------------------------

import type { AdminDevice } from '../models/admin-device.model';

import { getAdminDeviceTypeLabel } from './device-type.utils';

// =============================================================================
// Types
// =============================================================================

export interface AdminDeviceMetadataEntry {
  readonly label: string;
  readonly value: string;
}

// =============================================================================
// String Normalization
// =============================================================================

function normalizeMetadataValue(
  value: string | undefined,
): string | undefined {
  if (!value) {
    return undefined;
  }

  const normalizedValue = value.trim();

  return normalizedValue.length > 0
    ? normalizedValue
    : undefined;
}

// =============================================================================
// Device Display Name
// =============================================================================

export function getAdminDeviceDisplayName(
  device: AdminDevice,
): string {
  const name = normalizeMetadataValue(device.name);

  if (name) {
    return name;
  }

  const browser = normalizeMetadataValue(device.browser);

  if (browser) {
    return browser;
  }

  return `${getAdminDeviceTypeLabel(device.deviceType)} device`;
}

// =============================================================================
// Platform Metadata
// =============================================================================

export function getAdminDevicePlatformLabel(
  device: AdminDevice,
): string | undefined {
  return normalizeMetadataValue(device.platform);
}

// =============================================================================
// Operating System Metadata
// =============================================================================

export function getAdminDeviceOperatingSystemLabel(
  device: AdminDevice,
): string | undefined {
  const operatingSystem = normalizeMetadataValue(
    device.operatingSystem,
  );

  const version = normalizeMetadataValue(
    device.operatingSystemVersion,
  );

  if (!operatingSystem) {
    return version;
  }

  if (!version) {
    return operatingSystem;
  }

  return `${operatingSystem} ${version}`;
}

// =============================================================================
// Browser Metadata
// =============================================================================

export function getAdminDeviceBrowserLabel(
  device: AdminDevice,
): string | undefined {
  const browser = normalizeMetadataValue(device.browser);

  const version = normalizeMetadataValue(
    device.browserVersion,
  );

  if (!browser) {
    return version;
  }

  if (!version) {
    return browser;
  }

  return `${browser} ${version}`;
}

// =============================================================================
// Metadata Collection
// =============================================================================

export function getAdminDeviceMetadataEntries(
  device: AdminDevice,
): readonly AdminDeviceMetadataEntry[] {
  const entries: AdminDeviceMetadataEntry[] = [];

  const platform = getAdminDevicePlatformLabel(device);

  const operatingSystem =
    getAdminDeviceOperatingSystemLabel(device);

  const browser = getAdminDeviceBrowserLabel(device);

  if (platform) {
    entries.push({
      label: 'Platform',
      value: platform,
    });
  }

  if (operatingSystem) {
    entries.push({
      label: 'Operating system',
      value: operatingSystem,
    });
  }

  if (browser) {
    entries.push({
      label: 'Browser',
      value: browser,
    });
  }

  return entries;
}

// =============================================================================
// Metadata Availability
// =============================================================================

export function hasAdminDeviceMetadata(
  device: AdminDevice,
): boolean {
  return getAdminDeviceMetadataEntries(device).length > 0;
}