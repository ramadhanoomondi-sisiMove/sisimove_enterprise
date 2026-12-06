
// =============================================================================
// Admin Recovery — Response Mapper
// =============================================================================
//
// Maps backend recovery responses into the frontend AdminRecovery model.
//
// Responsibilities:
// - Preserve the public recovery identifier.
// - Preserve the public identity reference.
// - Map recovery classification and lifecycle status.
// - Preserve backend-calculated expiry and usability fields.
// - Never expose internal persistence IDs or recovery token hashes.
// - Never calculate lifecycle state independently of the backend.
//
// =============================================================================

import type { AdminRecovery } from '../models/admin-recovery.model';
import type {
  AdminRecoveryStatus,
  AdminRecoveryType,
} from '../models/admin-recovery.enums';

// =============================================================================
// Backend Response Contract
// =============================================================================
//
// This interface mirrors the public RecoveryResponse contract.
//
// Do not add internal persistence fields such as:
// - id
// - recoveryTokenHash
// - raw recovery tokens
//
// =============================================================================

export interface AdminRecoveryApiResponse {
  publicId: string;

  identityPublicId: string;

  type: string;

  status: string;

  hasRecoveryToken: boolean;

  requestedAt: string;

  expiresAt: string;

  isExpired: boolean;

  isUsable: boolean;

  isNotUsable: boolean;

  completedAt: string | undefined;

  cancelledAt: string | undefined;

  createdAt: string;

  updatedAt: string;
}

// =============================================================================
// Type Mapping
// =============================================================================

function mapRecoveryType(
  type: string,
): AdminRecoveryType {
  return type as AdminRecoveryType;
}

// =============================================================================
// Status Mapping
// =============================================================================

function mapRecoveryStatus(
  status: string,
): AdminRecoveryStatus {
  return status as AdminRecoveryStatus;
}

// =============================================================================
// Single Recovery Mapper
// =============================================================================

export function mapAdminRecovery(
  response: AdminRecoveryApiResponse,
): AdminRecovery {
  return {
    publicId: response.publicId,

    identityPublicId: response.identityPublicId,

    type: mapRecoveryType(response.type),

    status: mapRecoveryStatus(response.status),

    hasRecoveryToken: response.hasRecoveryToken,

    requestedAt: response.requestedAt,

    expiresAt: response.expiresAt,

    isExpired: response.isExpired,

    isUsable: response.isUsable,

    isNotUsable: response.isNotUsable,

    completedAt: response.completedAt,

    cancelledAt: response.cancelledAt,

    createdAt: response.createdAt,

    updatedAt: response.updatedAt,
  };
}

// =============================================================================
// Recovery Collection Mapper
// =============================================================================

export function mapAdminRecoveries(
  responses: AdminRecoveryApiResponse[],
): AdminRecovery[] {
  return responses.map(mapAdminRecovery);
}
