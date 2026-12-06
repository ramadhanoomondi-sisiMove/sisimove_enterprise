
// =============================================================================
// Admin Recovery — Model
// =============================================================================
//
// Represents a Recovery returned by the backend.
//
// Security:
// - Never expose recoveryTokenHash.
// - Never expose raw recovery tokens.
// - Never expose internal persistence IDs.
// - Use public identities only.
//
// =============================================================================

import type {
  AdminRecoveryStatus,
  AdminRecoveryType,
} from './admin-recovery.enums';

// =============================================================================
// Recovery Model
// =============================================================================

export interface AdminRecovery {
  // ---------------------------------------------------------------------------
  // Public Identity
  // ---------------------------------------------------------------------------

  /** Public identity of the Recovery. */
  publicId: string;

  /** Public identity reference of the associated Identity. */
  identityPublicId: string;

  // ---------------------------------------------------------------------------
  // Classification
  // ---------------------------------------------------------------------------

  /** Recovery workflow type. */
  type: AdminRecoveryType;

  // ---------------------------------------------------------------------------
  // Lifecycle
  // ---------------------------------------------------------------------------

  /** Persisted Recovery lifecycle status. */
  status: AdminRecoveryStatus;

  /** Whether a recovery-token hash is currently persisted. */
  hasRecoveryToken: boolean;

  // ---------------------------------------------------------------------------
  // Recovery Timestamps
  // ---------------------------------------------------------------------------

  requestedAt: string;

  expiresAt: string;

  completedAt: string | undefined;

  cancelledAt: string | undefined;

  // ---------------------------------------------------------------------------
  // Dynamic Lifecycle State
  // ---------------------------------------------------------------------------

  /** Whether the Recovery has dynamically expired. */
  isExpired: boolean;

  /** Whether the Recovery is currently usable. */
  isUsable: boolean;

  /** Whether the Recovery is currently not usable. */
  isNotUsable: boolean;

  // ---------------------------------------------------------------------------
  // Audit
  // ---------------------------------------------------------------------------

  createdAt: string;

  updatedAt: string;
}

// =============================================================================
// Recovery Collection
// =============================================================================

export type AdminRecoveryList = AdminRecovery[];

// =============================================================================
// Recovery Reference
// =============================================================================

export interface AdminRecoveryReference {
  publicId: string;
  identityPublicId: string;
}