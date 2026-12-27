
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Journey Preferences Card
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - display smoking preference;
// - display pet policy;
// - display luggage policy;
// - display conversation preference;
// - display music preference;
// - handle journeys without preference information.
//
// This component is presentation-only.
// It does not infer or modify preference policies.
// -----------------------------------------------------------------------------

import type { ProviderJourneyDetailPreferences } from '../../models/provider-journey-detail.model';

import { Card } from '@/components/ui';

interface JourneyPreferencesCardProps {
  readonly preferences: ProviderJourneyDetailPreferences | null;
  readonly className?: string;
}

interface PreferenceItemProps {
  readonly label: string;
  readonly value: string;
}

function formatPreference(value: string): string {
  return value
    .replaceAll('_', ' ')
    .toLowerCase()
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function PreferenceItem({ label, value }: PreferenceItemProps) {
  return (
    <div className="flex min-w-0 items-start justify-between gap-4">
      <dt className="text-sm text-[var(--foreground-muted)]">
        {label}
      </dt>

      <dd className="text-right text-sm font-medium text-[var(--foreground)]">
        {formatPreference(value)}
      </dd>
    </div>
  );
}

export function JourneyPreferencesCard({
  preferences,
  className,
}: JourneyPreferencesCardProps) {
  return (
    <Card
      variant="outlined"
      padding="md"
      className={className}
    >
      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Passenger preferences
          </h3>
          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Journey environment and passenger policies.
          </p>
        </div>

        {!preferences ? (
          <p className="text-sm text-[var(--foreground-muted)]">
            No passenger preferences are available for this journey.
          </p>
        ) : (
          <dl className="space-y-3">
            <PreferenceItem
              label="Smoking"
              value={preferences.smoking}
            />

            <div className="border-t border-[var(--border-subtle)]" />

            <PreferenceItem
              label="Pets"
              value={preferences.pets}
            />

            <div className="border-t border-[var(--border-subtle)]" />

            <PreferenceItem
              label="Luggage"
              value={preferences.luggage}
            />

            <div className="border-t border-[var(--border-subtle)]" />

            <PreferenceItem
              label="Conversation"
              value={preferences.conversation}
            />

            <div className="border-t border-[var(--border-subtle)]" />

            <PreferenceItem
              label="Music"
              value={preferences.music}
            />
          </dl>
        )}
      </div>
    </Card>
  );
}

export default JourneyPreferencesCard;
