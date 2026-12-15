
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Platform Ownership Error State
// -----------------------------------------------------------------------------
//
// Domain-specific error presentation for Platform Ownership.
//
// Responsibilities:
// - Display actual backend error messages.
// - Extract HTTP status, error code and request path.
// - Support API errors and network errors.
// - Provide retry and optional secondary actions.
// - Reuse the shared design-system ErrorState primitive.
//
// Non-responsibilities:
// - No API requests.
// - No query management.
// - No navigation.
// - No ownership mutations.
// - No domain authorization decisions.
//
// -----------------------------------------------------------------------------

import type { ReactNode } from 'react';

import {
  ErrorState,
  type ErrorStateAction,
} from '@/components/ui/error-state';



interface PlatformOwnershipErrorDetails {
  statusCode?: number;
  code?: string;
  message?: string;
  path?: string;
}

export interface AdminPlatformOwnershipErrorStateProps {

  /**
   * Optional visual element displayed above the error title.
   */
  icon?: ReactNode;

  /**
   * Main error heading.
   */
  title?: string;

  /**
   * Supporting description when no backend error is available.
   */
  description?: string;

  /**
   * Actual error received from the API or React Query.
   */
  error?: unknown;

  /**
   * Optional retry action.
   */
  retryAction?: ErrorStateAction;

  /**
   * Optional secondary action.
   */
  secondaryAction?: ErrorStateAction;

  /**
   * Additional classes for the root element.
   */
  className?: string;
}


// =============================================================================
// Error Extraction
// =============================================================================

/**
 * Safely checks whether a value is an object.
 */
function isRecord(
  value: unknown,
): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}


/**
 * Extracts a readable backend message.
 */
function extractMessage(
  value: unknown,
): string | undefined {

  if (typeof value === 'string' && value.trim()) {
    return value.trim();
  }

  if (Array.isArray(value)) {
    const messages = value.filter(
      (item): item is string =>
        typeof item === 'string' && item.trim().length > 0,
    );

    return messages.length > 0
      ? messages.join('; ')
      : undefined;
  }

  return undefined;
}


/**
 * Extracts backend error details from common HTTP error structures.
 *
 * Supports:
 * - ApiError with direct properties.
 * - Backend error response attached to response.data.
 * - Backend error response attached to response.body.
 * - Backend error response attached to data.
 */
function extractPlatformOwnershipError(
  error: unknown,
): PlatformOwnershipErrorDetails | undefined {

  if (!isRecord(error)) {
    return undefined;
  }

  const response = isRecord(error.response)
    ? error.response
    : undefined;

  const responseData = response && isRecord(response.data)
    ? response.data
    : response && isRecord(response.body)
      ? response.body
      : undefined;

  const data = isRecord(error.data)
    ? error.data
    : undefined;

  const backendError =
    responseData ??
    data ??
    error;

  const statusCode =
    typeof backendError.statusCode === 'number'
      ? backendError.statusCode
      : typeof backendError.status === 'number'
        ? backendError.status
        : typeof response?.status === 'number'
          ? response.status
          : typeof error.statusCode === 'number'
            ? error.statusCode
            : typeof error.status === 'number'
              ? error.status
              : undefined;

  const code =
    typeof backendError.code === 'string'
      ? backendError.code
      : typeof error.code === 'string'
        ? error.code
        : undefined;

  const message =
    extractMessage(backendError.message) ??
    extractMessage(error.message);

  const path =
    typeof backendError.path === 'string'
      ? backendError.path
      : undefined;

  if (!statusCode && !code && !message && !path) {
    return undefined;
  }

  return {
    statusCode,
    code,
    message,
    path,
  };
}


// =============================================================================
// HTTP Status Labels
// =============================================================================

function getStatusLabel(
  statusCode?: number,
): string | undefined {

  if (!statusCode) {
    return undefined;
  }

  const labels: Record<number, string> = {
    400: 'Bad Request',
    401: 'Unauthorized',
    403: 'Forbidden',
    404: 'Not Found',
    409: 'Conflict',
    422: 'Validation Failed',
    429: 'Too Many Requests',
    500: 'Internal Server Error',
    502: 'Bad Gateway',
    503: 'Service Unavailable',
    504: 'Gateway Timeout',
  };

  return labels[statusCode] ?? 'HTTP Error';
}


// =============================================================================
// Component
// =============================================================================

export function AdminPlatformOwnershipErrorState({
  icon,
  title = 'Unable to load platform ownership',
  description = 'We could not retrieve the platform ownership information. Please try again.',
  error,
  retryAction,
  secondaryAction,
  className,
}: AdminPlatformOwnershipErrorStateProps) {

  const details = extractPlatformOwnershipError(error);

  const errorDescription =
    details?.message ?? description;

  const statusLabel = getStatusLabel(details?.statusCode);

  const metadata = [
    details?.statusCode !== undefined
      ? `${details.statusCode}${statusLabel ? ` — ${statusLabel}` : ''}`
      : undefined,

    details?.code,

    details?.path,
  ].filter(Boolean);

  const displayDescription = metadata.length > 0
    ? `${errorDescription}\n\n${metadata.join(' · ')}`
    : errorDescription;

  return (
    <ErrorState
      icon={icon}
      title={title}
      description={displayDescription}
      retryAction={retryAction}
      secondaryAction={secondaryAction}
      className={className}
    />
  );
}
