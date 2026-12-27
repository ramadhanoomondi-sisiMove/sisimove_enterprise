
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Journey Booking Payment Badge
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - display the payment status associated with a Journey Booking;
// - use the established Journey Booking payment status constants;
// - provide consistent visual treatment for known payment statuses;
// - safely display unknown payment status values.
//
// -----------------------------------------------------------------------------

import type { HTMLAttributes } from 'react';

import {
  JourneyBookingPaymentStatus,
} from '../../../models/provider-journey-booking.enums';

// =============================================================================
// Props
// =============================================================================

export interface JourneyBookingPaymentBadgeProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  readonly status: string;
}

// =============================================================================
// Payment Status Presentation
// =============================================================================

interface PaymentStatusPresentation {
  readonly label: string;
  readonly className: string;
}

const PAYMENT_STATUS_PRESENTATION: Record<
  string,
  PaymentStatusPresentation
> = {
  [JourneyBookingPaymentStatus.PENDING]: {
    label: 'Payment pending',
    className:
      'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300',
  },

  [JourneyBookingPaymentStatus.AUTHORIZED]: {
    label: 'Authorized',
    className:
      'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300',
  },

  [JourneyBookingPaymentStatus.CAPTURED]: {
    label: 'Paid',
    className:
      'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300',
  },

  [JourneyBookingPaymentStatus.FAILED]: {
    label: 'Payment failed',
    className:
      'border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300',
  },

  [JourneyBookingPaymentStatus.REFUNDED]: {
    label: 'Refunded',
    className:
      'border-purple-200 bg-purple-50 text-purple-700 dark:border-purple-900 dark:bg-purple-950/40 dark:text-purple-300',
  },
};

// =============================================================================
// Helpers
// =============================================================================

function formatUnknownPaymentStatus(status: string): string {
  const normalized = status.trim().replace(/[_-]+/g, ' ');

  if (!normalized) {
    return 'Unknown payment status';
  }

  return normalized
    .toLowerCase()
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

// =============================================================================
// Component
// =============================================================================

export function JourneyBookingPaymentBadge({
  status,
  className,
  ...props
}: JourneyBookingPaymentBadgeProps) {
  const normalizedStatus = status.trim().toUpperCase();

  const presentation =
    PAYMENT_STATUS_PRESENTATION[normalizedStatus];

  const label =
    presentation?.label ?? formatUnknownPaymentStatus(status);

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

export default JourneyBookingPaymentBadge;
