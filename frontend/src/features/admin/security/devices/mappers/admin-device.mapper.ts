// -----------------------------------------------------------------------------
// Admin — Device Mapper
// -----------------------------------------------------------------------------
//
// Maps backend Device API responses into frontend AdminDevice models.
//
// Responsibilities:
// - Normalize API response values.
// - Convert serialized dates into Date instances.
// - Normalize nullable optional metadata.
// - Validate backend enum values.
// - Keep backend response contracts isolated from UI components.
//
// Important:
// - Device fingerprints are intentionally excluded by the backend.
// - This mapper must never expect or expose fingerprint data.
// -----------------------------------------------------------------------------

import {
  AdminDeviceStatus,
  AdminDeviceTrustLevel,
  AdminDeviceType,
} from '../models/admin-device.enums';

import type {
  AdminDevice,
  AdminDeviceApiResponse,
} from '../models/admin-device.model';

// =============================================================================
// Mapping Errors
// =============================================================================

export class AdminDeviceMappingError extends Error {
  constructor(
    message: string,
    options?: ErrorOptions,
  ) {
    super(message, options);

    this.name = 'AdminDeviceMappingError';
  }
}

// =============================================================================
// Date Mapping
// =============================================================================

function mapRequiredDate(
  value: string,
  fieldName: string,
): Date {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    throw new AdminDeviceMappingError(
      `Invalid device response date for "${fieldName}".`,
    );
  }

  return date;
}

function mapOptionalDate(
  value: string | null | undefined,
  fieldName: string,
): Date | undefined {
  if (value == null) {
    return undefined;
  }

  return mapRequiredDate(value, fieldName);
}

// =============================================================================
// Optional String Mapping
// =============================================================================

function mapOptionalString(
  value: string | null | undefined,
): string | undefined {
  if (value == null) {
    return undefined;
  }

  const normalizedValue = value.trim();

  return normalizedValue.length > 0
    ? normalizedValue
    : undefined;
}

// =============================================================================
// Enum Mapping
// =============================================================================

function mapEnumValue<T extends string>(
  value: string,
  allowedValues: readonly T[],
  fieldName: string,
): T {
  if (!allowedValues.includes(value as T)) {
    throw new AdminDeviceMappingError(
      `Unsupported device response value "${value}" for "${fieldName}".`,
    );
  }

  return value as T;
}

function mapDeviceStatus(
  value: string,
): AdminDeviceStatus {
  return mapEnumValue(
    value,
    Object.values(AdminDeviceStatus),
    'status',
  );
}

function mapDeviceTrustLevel(
  value: string,
): AdminDeviceTrustLevel {
  return mapEnumValue(
    value,
    Object.values(AdminDeviceTrustLevel),
    'trustLevel',
  );
}

function mapDeviceType(
  value: string,
): AdminDeviceType {
  return mapEnumValue(
    value,
    Object.values(AdminDeviceType),
    'deviceType',
  );
}

// =============================================================================
// Single Device Mapping
// =============================================================================

export function mapAdminDeviceResponse(
  response: AdminDeviceApiResponse,
): AdminDevice {
  if (!response || typeof response !== 'object') {
    throw new AdminDeviceMappingError(
      'Invalid device API response.',
    );
  }

  return {
    publicId: response.publicId,
    identityPublicId: response.identityPublicId,

    status: mapDeviceStatus(response.status),

    trustLevel: mapDeviceTrustLevel(response.trustLevel),

    trustedAt: mapOptionalDate(
      response.trustedAt,
      'trustedAt',
    ),

    name: mapOptionalString(response.name),

    platform: mapOptionalString(response.platform),

    operatingSystem: mapOptionalString(
      response.operatingSystem,
    ),

    operatingSystemVersion: mapOptionalString(
      response.operatingSystemVersion,
    ),

    browser: mapOptionalString(response.browser),

    browserVersion: mapOptionalString(
      response.browserVersion,
    ),

    deviceType: mapDeviceType(response.deviceType),

    lastSeenAt: mapOptionalDate(
      response.lastSeenAt,
      'lastSeenAt',
    ),

    revokedAt: mapOptionalDate(
      response.revokedAt,
      'revokedAt',
    ),

    createdAt: mapRequiredDate(
      response.createdAt,
      'createdAt',
    ),

    updatedAt: mapRequiredDate(
      response.updatedAt,
      'updatedAt',
    ),
  };
}

// =============================================================================
// Device Collection Mapping
// =============================================================================

export function mapAdminDeviceResponses(
  responses: readonly AdminDeviceApiResponse[],
): readonly AdminDevice[] {
  if (!Array.isArray(responses)) {
    throw new AdminDeviceMappingError(
      'Invalid device collection API response.',
    );
  }

  return responses.map(mapAdminDeviceResponse);
}