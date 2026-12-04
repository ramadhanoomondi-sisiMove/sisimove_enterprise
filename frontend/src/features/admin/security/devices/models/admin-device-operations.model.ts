// -----------------------------------------------------------------------------
// Admin — Device Operations Model
// -----------------------------------------------------------------------------
//
// Defines Device administration operation contracts.
//
// Supported operations:
// - Trust Device
// - Revoke Device
// - Record Device Seen
//
// Device state transitions remain owned by the backend application/domain
// layer.
// -----------------------------------------------------------------------------

import type {
  AdminDeviceOperation,
  AdminDeviceOperationStatus,
} from './admin-device.enums';

import type { AdminDevice } from './admin-device.model';

// =============================================================================
// Common Operation Context
// =============================================================================

export interface AdminDeviceOperationContext {
  /**
   * Optional causation reference propagated to the backend.
   */
  readonly causationId?: string;
}

// =============================================================================
// Trust Device
// =============================================================================

export interface AdminDeviceTrustRequest
  extends AdminDeviceOperationContext {
  /**
   * Timestamp at which the Device is being trusted.
   */
  readonly trustedAt: string;
}

// =============================================================================
// Revoke Device
// =============================================================================

export interface AdminDeviceRevokeRequest
  extends AdminDeviceOperationContext {
  /**
   * Timestamp at which the Device is being revoked.
   */
  readonly revokedAt: string;
}

// =============================================================================
// Record Device Seen
// =============================================================================

export interface AdminDeviceRecordSeenRequest
  extends AdminDeviceOperationContext {
  /**
   * Timestamp of the Device observation.
   */
  readonly lastSeenAt: string;
}

// =============================================================================
// Operation Request
// =============================================================================

export interface AdminDeviceOperationRequest {
  readonly devicePublicId: string;

  readonly operation: AdminDeviceOperation;
}

// =============================================================================
// Operation Result
// =============================================================================

export interface AdminDeviceOperationResult {
  readonly device: AdminDevice;

  readonly operation: AdminDeviceOperation;

  readonly status: AdminDeviceOperationStatus;

  readonly message?: string;
}

// =============================================================================
// Operation Feedback
// =============================================================================

export interface AdminDeviceOperationFeedback {
  readonly status: AdminDeviceOperationStatus;

  readonly operation?: AdminDeviceOperation;

  readonly message?: string;

  readonly devicePublicId?: string;
}

// =============================================================================
// Operation State
// =============================================================================

export interface AdminDeviceOperationState {
  readonly isLoading: boolean;

  readonly operation: AdminDeviceOperation | null;

  readonly devicePublicId: string | null;

  readonly feedback: AdminDeviceOperationFeedback | null;
}

// =============================================================================
// Operation Error
// =============================================================================

export interface AdminDeviceOperationError {
  readonly message: string;

  readonly code?: string;

  readonly statusCode?: number;
}

// =============================================================================
// Operation Confirmation
// =============================================================================

export interface AdminDeviceOperationConfirmation {
  readonly operation: AdminDeviceOperation;

  readonly devicePublicId: string;

  readonly deviceName?: string;

  readonly requiresConfirmation: boolean;

  readonly description: string;
}

// =============================================================================
// Operation Permissions
// =============================================================================

export type AdminDevicePermission =
  | 'device:read'
  | 'device:create'
  | 'device:trust'
  | 'device:write'
  | 'device:revoke';