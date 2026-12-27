
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Journey Booking Payment Panel
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - display the booking payment status;
// - display the payment amount and currency;
// - display the cross-domain transaction reference;
// - display payment lifecycle timestamps;
// - display the recorded failure reason when available.
//
// Data boundary:
// - all payment information comes from booking.payment;
// - nullable fields are handled explicitly;
// - this component does not initiate or modify payments.
// -----------------------------------------------------------------------------

import {
  useId,
} from 'react';

import type {
  HTMLAttributes,
} from 'react';

import type {
  ProviderJourneyBookingDetail,
} from '../../../models/provider-journey-booking-detail.model';

import {
  JourneyBookingPaymentBadge,
} from '../shared/JourneyBookingPaymentBadge';

// =============================================================================
// Props
// =============================================================================

export interface JourneyBookingPaymentPanelProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  readonly booking: ProviderJourneyBookingDetail;
}

// =============================================================================
// Formatting
// =============================================================================

function formatMoney(
  amount: number,
  currency: string,
): string {
  try {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toLocaleString('en-KE')}`;
  }
}

function formatDateTime(
  value: Date,
): string {
  return new Intl.DateTimeFormat('en-KE', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(value);
}

// =============================================================================
// Information Item
// =============================================================================

interface PaymentInformationItemProps {
  readonly label: string;
  readonly value: string;
  readonly breakAll?: boolean;
}

function PaymentInformationItem({
  label,
  value,
  breakAll = false,
}: PaymentInformationItemProps) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-medium uppercase tracking-wide text-[var(--muted-foreground)]">
        {label}
      </dt>

      <dd
        className={[
          'mt-1 text-sm font-medium text-[var(--foreground)]',
          breakAll ? 'break-all' : 'break-words',
        ].join(' ')}
      >
        {value}
      </dd>
    </div>
  );
}

// =============================================================================
// Component
// =============================================================================

export function JourneyBookingPaymentPanel({
  booking,
  className,
  ...sectionProps
}: JourneyBookingPaymentPanelProps) {
  const headingId = useId();

  const payment = booking.payment;

  if (!payment) {
    return (
      <section
        {...sectionProps}
        aria-labelledby={headingId}
        className={[
          'rounded-xl border border-[var(--border)]',
          'bg-[var(--card)] p-4 sm:p-5',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <h2
          id={headingId}
          className="text-base font-semibold text-[var(--foreground)]"
        >
          Payment
        </h2>

        <p className="mt-3 text-sm text-[var(--muted-foreground)]">
          Payment information is unavailable for this booking.
        </p>
      </section>
    );
  }

  const lifecycleItems = [
    {
      label: 'Authorized',
      value: payment.authorizedAt,
    },
    {
      label: 'Captured',
      value: payment.capturedAt,
    },
    {
      label: 'Failed',
      value: payment.failedAt,
    },
    {
      label: 'Refunded',
      value: payment.refundedAt,
    },
  ].filter(
    (
      item,
    ): item is {
      label: string;
      value: Date;
    } => item.value !== null,
  );

  return (
    <section
      {...sectionProps}
      aria-labelledby={headingId}
      className={[
        'rounded-xl border border-[var(--border)]',
        'bg-[var(--card)] p-4 sm:p-5',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            id={headingId}
            className="text-base font-semibold text-[var(--foreground)]"
          >
            Payment
          </h2>

          <p className="mt-1 text-sm text-[var(--muted-foreground)]">
            Payment record and transaction details.
          </p>
        </div>

        <JourneyBookingPaymentBadge status={payment.status} />
      </div>

      {/* Amount */}

      <div className="rounded-lg border border-[var(--border)] p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-[var(--muted-foreground)]">
          Payment amount
        </p>

        <p className="mt-2 text-2xl font-bold tabular-nums text-[var(--foreground)]">
          {formatMoney(payment.amount, payment.currency)}
        </p>
      </div>

      {/* Payment identity */}

      <dl className="mt-5 grid gap-4 sm:grid-cols-2">
        <PaymentInformationItem
          label="Payment ID"
          value={payment.publicId}
          breakAll
        />

        {payment.transactionPublicId !== null && (
          <PaymentInformationItem
            label="Transaction reference"
            value={payment.transactionPublicId}
            breakAll
          />
        )}

        <PaymentInformationItem
          label="Created"
          value={formatDateTime(payment.createdAt)}
        />

        <PaymentInformationItem
          label="Last updated"
          value={formatDateTime(payment.updatedAt)}
        />
      </dl>

      {/* Payment lifecycle */}

      {lifecycleItems.length > 0 && (
        <div className="mt-6 border-t border-[var(--border)] pt-5">
          <h3 className="mb-4 text-sm font-semibold text-[var(--foreground)]">
            Payment lifecycle
          </h3>

          <dl className="grid gap-4 sm:grid-cols-2">
            {lifecycleItems.map((item) => (
              <PaymentInformationItem
                key={item.label}
                label={item.label}
                value={formatDateTime(item.value)}
              />
            ))}
          </dl>
        </div>
      )}

      {/* Failure information */}

      {payment.failureReason !== null && (
        <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Failure reason
          </h3>

          <p className="mt-2 whitespace-pre-wrap text-sm text-[var(--muted-foreground)]">
            {payment.failureReason}
          </p>
        </div>
      )}
    </section>
  );
}

export default JourneyBookingPaymentPanel;
