
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Journey Booking Status Badge
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - display the lifecycle status of a Journey Booking;
// - use the established Journey Booking status constants;
// - provide consistent visual treatment for known statuses;
// - safely display unknown status values.
//
// -----------------------------------------------------------------------------

import type { HTMLAttributes } from 'react';

import {
  JourneyBookingStatus,
} from '../../../models/provider-journey-booking.enums';

// =============================================================================
// Props
// =============================================================================

export interface JourneyBookingStatusBadgeProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  readonly status: string;
}

// =============================================================================
// Status Presentation
// =============================================================================

interface StatusPresentation {
  readonly label: string;
  readonly className: string;
}

const STATUS_PRESENTATION: Record<string, StatusPresentation> = {
  [JourneyBookingStatus.PENDING]: {
    label: 'Pending',
    className:
      'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300',
  },

  [JourneyBookingStatus.CONFIRMED]: {
    label: 'Confirmed',
    className:
      'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300',
  },

  [JourneyBookingStatus.CANCELLED]: {
    label: 'Cancelled',
    className:
      'border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300',
  },

  [JourneyBookingStatus.COMPLETED]: {
    label: 'Completed',
    className:
      'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300',
  },

  [JourneyBookingStatus.EXPIRED]: {
    label: 'Expired',
    className:
      'border-gray-200 bg-gray-50 text-gray-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300',
  },
};

// =============================================================================
// Helpers
// =============================================================================

function formatUnknownStatus(status: string): string {
  const normalized = status.trim().replace(/[_-]+/g, ' ');

  if (!normalized) {
    return 'Unknown';
  }

  return normalized
    .toLowerCase()
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

// =============================================================================
// Component
// =============================================================================

export function JourneyBookingStatusBadge({
  status,
  className,
  ...props
}: JourneyBookingStatusBadgeProps) {
  const normalizedStatus = status.trim().toUpperCase();

  const presentation = STATUS_PRESENTATION[normalizedStatus];

  const label = presentation?.label ?? formatUnknownStatus(status);

  const statusClassName =
    presentation?.className ??
    'border-gray-200 bg-gray-50 text-gray-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300';

  return (
    <span
      {...props}
      className={[
        'inline-flex',
        'items-center',
        'rounded-full',
        'border',
        'px-2.5',
        'py-1',
        'text-xs',
        'font-medium',
        'leading-none',
        'whitespace-nowrap',
        statusClassName,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {label}
    </span>
  );
}

export default JourneyBookingStatusBadge;
