
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Journey Booking Details
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - compose the booking detail panels;
// - provide one booking detail object to each panel;
// - establish the layout and visual hierarchy;
// - keep data fetching and booking mutations outside this component.
//
// Data boundary:
// - receives an already-loaded ProviderJourneyBookingDetail;
// - does not fetch, mutate, or derive backend booking state.
// -----------------------------------------------------------------------------

import type {
  HTMLAttributes,
} from 'react';

import type {
  ProviderJourneyBookingDetail,
} from '../../../models/provider-journey-booking-detail.model';

import {
  JourneyBookingIdentityPanel,
} from './JourneyBookingIdentityPanel';

import {
  JourneyBookingPassengerPanel,
} from './JourneyBookingPassengerPanel';

import {
  JourneyBookingInformation,
} from './JourneyBookingInformation';

import {
  JourneyBookingPricingPanel,
} from './JourneyBookingPricingPanel';

import {
  JourneyBookingPaymentPanel,
} from './JourneyBookingPaymentPanel';

import {
  JourneyBookingCancellationPanel,
} from './JourneyBookingCancellationPanel';

import {
  JourneyBookingLifecyclePanel,
} from './JourneyBookingLifecyclePanel';

// =============================================================================
// Props
// =============================================================================

export interface JourneyBookingDetailsProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  readonly booking: ProviderJourneyBookingDetail;
}

// =============================================================================
// Component
// =============================================================================

export function JourneyBookingDetails({
  booking,
  className,
  ...containerProps
}: JourneyBookingDetailsProps) {
  return (
    <div
      {...containerProps}
      className={[
        'w-full space-y-5',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* Booking identity */}

      <JourneyBookingIdentityPanel
        booking={booking}
      />

      {/* Passenger information */}

      <JourneyBookingPassengerPanel
        booking={booking}
      />

      {/* Journey and vehicle information */}

      <JourneyBookingInformation
        booking={booking}
      />

      {/* Booking pricing */}

      <JourneyBookingPricingPanel
        booking={booking}
      />

      {/* Payment information */}

      <JourneyBookingPaymentPanel
        booking={booking}
      />

      {/* Cancellation information */}

      <JourneyBookingCancellationPanel
        booking={booking}
      />

      {/* Booking lifecycle and audit information */}

      <JourneyBookingLifecyclePanel
        booking={booking}
      />
    </div>
  );
}

export default JourneyBookingDetails;
