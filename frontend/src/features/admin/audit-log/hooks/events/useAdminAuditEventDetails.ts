
/* -----------------------------------------------------------------------------
 *
 * sisiMove — useAdminAuditEventDetails
 *
 * -----------------------------------------------------------------------------
 *
 * TanStack Query hook for retrieving an individual audit event.
 *
 * Responsibilities:
 * - Retrieve an audit event by public identifier.
 * - Cache individual event details.
 * - Prevent execution when the identifier is missing or invalid.
 * - Expose query loading, error, and refetch states.
 *
 * -----------------------------------------------------------------------------
 */

'use client';

import {
  useQuery,
  type UseQueryResult,
} from '@tanstack/react-query';

import type {
  AdminAuditEvent,
} from '../../models';

import {
  adminAuditLogApi,
  ADMIN_AUDIT_LOG_QUERY_KEYS,
} from '../../api';


// =============================================================================
// Configuration
// =============================================================================

const ADMIN_AUDIT_EVENT_DETAILS_STALE_TIME = 30_000;

const ADMIN_AUDIT_EVENT_PUBLIC_ID_MAX_LENGTH = 128;


// =============================================================================
// Identifier Normalization
// =============================================================================

/**
 * Normalize an audit-event public identifier.
 */
function normalizeAuditEventPublicId(
  publicId: string | undefined,
): string {
  return publicId?.trim() ?? '';
}


/**
 * Validate an audit-event public identifier.
 */
function isValidAuditEventPublicId(
  publicId: string,
): boolean {
  return (
    publicId.length > 0 &&
    publicId.length <= ADMIN_AUDIT_EVENT_PUBLIC_ID_MAX_LENGTH &&
    /^[a-zA-Z0-9_-]+$/.test(publicId)
  );
}


// =============================================================================
// Hook
// =============================================================================

/**
 * Retrieve an individual audit event.
 *
 * The query remains disabled until a valid public identifier is supplied.
 */
export function useAdminAuditEventDetails(
  auditEventPublicId: string | undefined,
): UseQueryResult<AdminAuditEvent, Error> {
  const normalizedPublicId = normalizeAuditEventPublicId(
    auditEventPublicId,
  );

  const isValidPublicId = isValidAuditEventPublicId(
    normalizedPublicId,
  );

  return useQuery<AdminAuditEvent, Error>({
    queryKey: ADMIN_AUDIT_LOG_QUERY_KEYS.EVENT_DETAIL(
      normalizedPublicId,
    ),

    queryFn: () => {
      if (!isValidPublicId) {
        throw new Error(
          'A valid audit-event public identifier is required.',
        );
      }

      return adminAuditLogApi.getEventDetails(
        normalizedPublicId,
      );
    },

    enabled: isValidPublicId,

    staleTime: ADMIN_AUDIT_EVENT_DETAILS_STALE_TIME,
  });
}


// =============================================================================
// Default Export
// =============================================================================

export default useAdminAuditEventDetails;
