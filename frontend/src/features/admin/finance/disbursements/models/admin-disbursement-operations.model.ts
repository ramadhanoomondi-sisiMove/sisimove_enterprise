
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Disbursement Operations Model
 * -----------------------------------------------------------------------------
 *
 * Defines frontend request payloads for the disbursement operations exposed
 * by the backend controller.
 *
 * These types describe transport payloads only.
 * They do not determine whether an operation is currently permitted.
 *
 * Backend lifecycle rules and permission guards remain authoritative.
 * -----------------------------------------------------------------------------
 */

import type { AdminDisbursementDestinationType } from './admin-disbursement.enums';

// =============================================================================
// Create
// =============================================================================

export interface CreateAdminDisbursementRequest {
  readonly sourceAccountPublicId: string;

  readonly destinationType: AdminDisbursementDestinationType;

  readonly destinationValue: string;

  readonly amount: number;

  readonly currency: string;

  readonly referenceType?: string;

  readonly referencePublicId?: string;
}

// =============================================================================
// Shared Lifecycle Operation Identity
// =============================================================================

/**
 * All lifecycle operation requests identify the target disbursement by its
 * public identity.
 */
export interface AdminDisbursementOperationRequest {
  readonly disbursementPublicId: string;
}

// =============================================================================
// Process
// =============================================================================

export type ProcessAdminDisbursementRequest =
  AdminDisbursementOperationRequest;

// =============================================================================
// Complete
// =============================================================================

export type CompleteAdminDisbursementRequest =
  AdminDisbursementOperationRequest;

// =============================================================================
// Fail
// =============================================================================

export interface FailAdminDisbursementRequest
  extends AdminDisbursementOperationRequest {
  readonly reason: string;
}

// =============================================================================
// Cancel
// =============================================================================

export type CancelAdminDisbursementRequest =
  AdminDisbursementOperationRequest;
