
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Audit Events API
 * -----------------------------------------------------------------------------
 *
 * Authenticated API adapter for retrieving audit-event collections.
 *
 * Backend endpoint:
 *   GET /admin/audit-log/events
 *
 * Responsibilities:
 * - Retrieve paginated audit events.
 * - Serialize supported audit-event filters.
 * - Apply backend-compatible pagination parameters.
 * - Map backend responses into frontend models.
 *
 * Security:
 * - Uses AuthenticatedApiClient.
 * - Does not access authSessionStorage directly.
 * - Does not expose raw StoredEvent payloads.
 *
 * -------------------------------------------------------------------------- */

import {
  authenticatedApiClient,
} from '@/features/authentication/http/authenticated-api-client';

import {
  AdminAuditEventCategory,
  AdminAuditEventSource,
} from '../models';

import type {
  AdminAuditEventPage,
} from '../models';

import {
  AdminAuditEventPageMapper,
} from '../mappers';

import {
  ADMIN_AUDIT_LOG_ENDPOINTS,
} from './admin-audit-log.endpoints';

// =============================================================================
// Types
// =============================================================================

/**
 * Supported audit-event collection filters.
 *
 * These names match GetAuditEventsQueryDto.
 */
export interface AdminAuditEventFilter {
  readonly category?: AdminAuditEventCategory;

  readonly source?: AdminAuditEventSource;

  readonly actorPublicId?: string;

  readonly eventName?: string;

  readonly aggregateId?: string;

  readonly aggregateType?: string;

  readonly correlationId?: string;

  readonly causationId?: string;

  readonly fromDate?: string;

  readonly toDate?: string;

  readonly searchTerm?: string;

  readonly page?: number;

  readonly pageSize?: number;
}

// =============================================================================
// Pagination Configuration
// =============================================================================

export const ADMIN_AUDIT_EVENT_PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_PAGE_SIZE: 25,
  MIN_PAGE: 1,
  MIN_PAGE_SIZE: 1,
  MAX_PAGE_SIZE: 100,
} as const;

// =============================================================================
// Query Parameter Utilities
// =============================================================================

/**
 * Append a non-empty optional string parameter.
 */
function appendStringParameter(
  params: URLSearchParams,
  key: string,
  value: string | undefined,
): void {
  if (value === undefined) {
    return;
  }

  const normalizedValue = value.trim();

  if (normalizedValue.length > 0) {
    params.set(key, normalizedValue);
  }
}

/**
 * Validate a positive pagination integer.
 */
function requirePositiveInteger(
  value: number,
  field: string,
): number {
  if (
    !Number.isSafeInteger(value) ||
    value < 1
  ) {
    throw new Error(
      `${field} must be a positive safe integer.`,
    );
  }

  return value;
}

/**
 * Validate the page size against the backend DTO constraint.
 */
function requirePageSize(value: number): number {
  const pageSize = requirePositiveInteger(
    value,
    'pageSize',
  );

  if (
    pageSize >
    ADMIN_AUDIT_EVENT_PAGINATION.MAX_PAGE_SIZE
  ) {
    throw new Error(
      `pageSize cannot exceed ${ADMIN_AUDIT_EVENT_PAGINATION.MAX_PAGE_SIZE}.`,
    );
  }

  return pageSize;
}

/**
 * Validate an optional enum value.
 */
function requireEnumValue<T extends string>(
  value: T,
  allowedValues: readonly T[],
  field: string,
): void {
  if (!allowedValues.includes(value)) {
    throw new Error(`Invalid audit-event ${field}.`);
  }
}

// =============================================================================
// Query Serialization
// =============================================================================

/**
 * Serialize supported audit-event filters.
 *
 * Pagination defaults match GetAuditEventsQueryDto.
 */
export function serializeAdminAuditEventFilter(
  filter: AdminAuditEventFilter = {},
): string {
  const params = new URLSearchParams();

  // ---------------------------------------------------------------------------
  // Enumerated Filters
  // ---------------------------------------------------------------------------

  if (filter.category !== undefined) {
    requireEnumValue(
      filter.category,
      Object.values(AdminAuditEventCategory),
      'category',
    );

    params.set('category', filter.category);
  }

  if (filter.source !== undefined) {
    requireEnumValue(
      filter.source,
      Object.values(AdminAuditEventSource),
      'source',
    );

    params.set('source', filter.source);
  }

  // ---------------------------------------------------------------------------
  // String Filters
  // ---------------------------------------------------------------------------

  const stringFilters = [
    ['actorPublicId', filter.actorPublicId],
    ['eventName', filter.eventName],
    ['aggregateId', filter.aggregateId],
    ['aggregateType', filter.aggregateType],
    ['correlationId', filter.correlationId],
    ['causationId', filter.causationId],
    ['fromDate', filter.fromDate],
    ['toDate', filter.toDate],
    ['searchTerm', filter.searchTerm],
  ] as const;

  for (const [key, value] of stringFilters) {
    appendStringParameter(params, key, value);
  }

  // ---------------------------------------------------------------------------
  // Pagination
  // ---------------------------------------------------------------------------

  const page = requirePositiveInteger(
    filter.page ??
      ADMIN_AUDIT_EVENT_PAGINATION.DEFAULT_PAGE,
    'page',
  );

  const pageSize = requirePageSize(
    filter.pageSize ??
      ADMIN_AUDIT_EVENT_PAGINATION.DEFAULT_PAGE_SIZE,
  );

  params.set('page', String(page));
  params.set('pageSize', String(pageSize));

  return params.toString();
}

// =============================================================================
// API Operations
// =============================================================================

/**
 * Retrieve a paginated collection of audit events.
 *
 * Filtering and pagination are performed by the backend.
 * The frontend does not paginate or filter the returned page locally.
 */
export async function getAdminAuditEvents(
  filter: AdminAuditEventFilter = {},
): Promise<AdminAuditEventPage> {
  const query = serializeAdminAuditEventFilter(filter);

  const path =
    `${ADMIN_AUDIT_LOG_ENDPOINTS.EVENTS.ALL}?${query}`;

  const response =
    await authenticatedApiClient.get<unknown>(path);

  return AdminAuditEventPageMapper.fromResponse(response);
}

// =============================================================================
// API Registry
// =============================================================================

export const adminAuditEventsApi = {
  get: getAdminAuditEvents,
} as const;

// =============================================================================
// Default Export
// =============================================================================

export default adminAuditEventsApi;
