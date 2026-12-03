
import type {
  AdminSessionOperation,
  AdminSessionRevocationReason,
} from './admin-session.enums';

/**
 * Request body for:
 * PATCH /sessions/:sessionPublicId/revoke
 *
 * Mirrors the fields used by the backend controller.
 */
export interface AdminRevokeSessionRequest {
  readonly revokedAt: string;

  readonly reason: AdminSessionRevocationReason;

  readonly causationId: string;
}

/**
 * Request body for:
 * PATCH /sessions/:sessionPublicId/expire
 *
 * Mirrors the fields used by the backend controller.
 */
export interface AdminExpireSessionRequest {
  readonly referenceDate: string;

  readonly causationId?: string;
}

/**
 * Session operation request map.
 */
export interface AdminSessionOperationRequestMap {
  readonly revoke: AdminRevokeSessionRequest;

  readonly expire: AdminExpireSessionRequest;
}

/**
 * Session operation feedback state.
 */
export type AdminSessionOperationFeedbackState =
  | 'success'
  | 'error';

/**
 * Session operation feedback.
 */
export interface AdminSessionOperationFeedback {
  readonly state: AdminSessionOperationFeedbackState;

  readonly message: string;

  readonly operation?: AdminSessionOperation;
}

/**
 * Session operation execution state.
 */
export interface AdminSessionOperationState {
  readonly operation: AdminSessionOperation | null;

  readonly isPending: boolean;

  readonly feedback: AdminSessionOperationFeedback | null;
}

/**
 * Session operation permission map.
 */
export interface AdminSessionOperationPermissionMap {
  readonly revoke: 'session:revoke';

  readonly expire: 'session:expire';
}

/**
 * Session operation availability.
 */
export interface AdminSessionOperationAvailability {
  readonly canRevoke: boolean;

  readonly canExpire: boolean;
}
