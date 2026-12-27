
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Journey Pricing Card
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - display the journey price;
// - display the configured currency;
// - handle journeys without pricing information.
//
// This component is presentation-only.
// It does not calculate, convert, or modify prices.
// -----------------------------------------------------------------------------

import type { ProviderJourneyDetailPricing } from '../../models/provider-journey-detail.model';

import { Card } from '@/components/ui';

interface JourneyPricingCardProps {
  readonly pricing: ProviderJourneyDetailPricing | null;
  readonly className?: string;
}

function formatAmount(amount: number, currency: string): string {
  if (!Number.isFinite(amount)) {
    return 'Unavailable';
  }

  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toLocaleString()}`;
  }
}

export function JourneyPricingCard({
  pricing,
  className,
}: JourneyPricingCardProps) {
  return (
    <Card
      variant="outlined"
      padding="md"
      className={className}
    >
      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Journey pricing
          </h3>
          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Configured journey fare.
          </p>
        </div>

        {!pricing ? (
          <p className="text-sm text-[var(--foreground-muted)]">
            No pricing information is available for this journey.
          </p>
        ) : (
          <div>
            <p className="text-2xl font-semibold tabular-nums text-[var(--foreground)]">
              {formatAmount(pricing.amount, pricing.currency)}
            </p>

            <p className="mt-1 text-xs text-[var(--foreground-muted)]">
              Currency: {pricing.currency}
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}

export default JourneyPricingCard;
