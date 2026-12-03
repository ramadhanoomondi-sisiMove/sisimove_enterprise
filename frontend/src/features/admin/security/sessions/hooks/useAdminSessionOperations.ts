
// -----------------------------------------------------------------------------
// sisiMove Admin — Session Operations Hook
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Revoke a Session.
// - Expire a Session.
// - Invalidate Session queries after successful mutations.
//
// Architecture:
// - API communication is delegated to adminSessionsApi.
// - Mutation payloads reuse the existing operation models.
// - Query keys are reused from useAdminSessions.
// - Backend owns authorization and lifecycle decisions.
// - No frontend permission checks are performed.
//
// -----------------------------------------------------------------------------

import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { adminSessionsApi } from '../api';

import {
  adminSessionKeys,
} from './useAdminSessions';

import type {
  AdminRevokeSessionRequest,
  AdminExpireSessionRequest,
} from '../models/admin-session-operations.model';

// =============================================================================
// Mutation Variables
// =============================================================================

export interface AdminRevokeSessionVariables {
  readonly publicId: string;
  readonly payload: AdminRevokeSessionRequest;
}

export interface AdminExpireSessionVariables {
  readonly publicId: string;
  readonly payload: AdminExpireSessionRequest;
}

// =============================================================================
// Hook
// =============================================================================

export function useAdminSessionOperations() {
  const queryClient = useQueryClient();

  // ===========================================================================
  // Cache Invalidation
  // ===========================================================================

  const invalidateSessions = async (): Promise<void> => {
    await queryClient.invalidateQueries({
      queryKey: adminSessionKeys.all,
    });
  };

  // ===========================================================================
  // Revoke Session
  // ===========================================================================

  const revokeMutation = useMutation({
    mutationFn: ({
      publicId,
      payload,
    }: AdminRevokeSessionVariables) =>
      adminSessionsApi.revokeSession(publicId, payload),

    onSuccess: invalidateSessions,
  });

  // ===========================================================================
  // Expire Session
  // ===========================================================================

  const expireMutation = useMutation({
    mutationFn: ({
      publicId,
      payload,
    }: AdminExpireSessionVariables) =>
      adminSessionsApi.expireSession(publicId, payload),

    onSuccess: invalidateSessions,
  });

  // ===========================================================================
  // Return
  // ===========================================================================

  return {
    // -------------------------------------------------------------------------
    // Revoke
    // -------------------------------------------------------------------------

    revokeSession: revokeMutation.mutate,
    revokeSessionAsync: revokeMutation.mutateAsync,
    isRevokingSession: revokeMutation.isPending,
    revokeSessionError: revokeMutation.error,
    revokeSessionMutation: revokeMutation,

    // -------------------------------------------------------------------------
    // Expire
    // -------------------------------------------------------------------------

    expireSession: expireMutation.mutate,
    expireSessionAsync: expireMutation.mutateAsync,
    isExpiringSession: expireMutation.isPending,
    expireSessionError: expireMutation.error,
    expireSessionMutation: expireMutation,
  };
}
