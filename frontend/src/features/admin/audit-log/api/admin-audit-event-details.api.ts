
/* -----------------------------------------------------------------------------

 * sisiMove — Admin Audit Event Details API

 * -----------------------------------------------------------------------------

 *
 * Authenticated API adapter for retrieving an individual audit event.
 *
 * Backend endpoint:
 *   GET /admin/audit-log/events/:auditEventPublicId
 *
 * Responsibilities:
 * - Retrieve one audit event by public identifier.
 * - Validate the supplied identifier.
 * - Map the backend response into an AdminAuditEvent model.
 *
 * Security:
 * - Uses AuthenticatedApiClient.
 * - Does not access authSessionStorage directly.
 * - Does not expose raw StoredEvent payloads.
 * - Does not expose unrestricted ownership metadata.
 *
 * -----------------------------------------------------------------------------
 */

import {
  authenticatedApiClient,
} from '@/features/authentication/http/authenticated-api-client';

import type {
  AdminAuditEvent,
} from '../models';

import {
  AdminAuditEventMapper,
} from '../mappers';

import {
  ADMIN_AUDIT_LOG_ENDPOINTS,
} from './admin-audit-log.endpoints';


// =============================================================================
// Validation
// =============================================================================

/**
 * Validate an audit-event public identifier.
 */
function requireAuditEventPublicId(
  publicId: string,
): string {
  const normalizedPublicId = publicId.trim();

  if (normalizedPublicId.length === 0) {
    throw new Error(
      'An audit-event public identifier is required.',
    );
  }

  return normalizedPublicId;
}


// =============================================================================
// API Operations
// =============================================================================

/**
 * Retrieve an individual audit event.
 */
export async function getAdminAuditEventDetails(
  auditEventPublicId: string,
): Promise<AdminAuditEvent> {
  const publicId = requireAuditEventPublicId(
    auditEventPublicId,
  );

  const path =
    ADMIN_AUDIT_LOG_ENDPOINTS.EVENTS.BY_PUBLIC_ID(publicId);

  const response = await authenticatedApiClient.get<unknown>(path);

  return AdminAuditEventMapper.fromResponse(response);
}


// =============================================================================
// API Registry
// =============================================================================

export const adminAuditEventDetailsApi = {
  get: getAdminAuditEventDetails,
} as const;


// =============================================================================
// Default Export
// =============================================================================

export default adminAuditEventDetailsApi;
