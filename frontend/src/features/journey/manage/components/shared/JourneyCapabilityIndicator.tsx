
/**
 * -----------------------------------------------------------------------------
 * sisiMove — Journey Capability Indicator
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Display Journey operation capabilities.
 * - Communicate which operations are currently available.
 * - Reuse the shared Badge primitive.
 *
 * Architecture:
 * - Presentation only.
 * - Uses the authoritative ProviderJourneyCapabilities model.
 * - Does not infer permissions from Journey status.
 * - Does not authorize or execute operations.
 * - Does not introduce external dependencies.
 *
 * -----------------------------------------------------------------------------
 */

import {
  Badge,
} from '@/components/ui';

import type {
  ProviderJourneyCapabilities,
} from '../../models/provider-journey-capabilities.model';

// =============================================================================
// Types
// =============================================================================

export interface JourneyCapabilityIndicatorProps {
  /**
   * Capability information supplied by the backend.
   */
  readonly capabilities:
    | ProviderJourneyCapabilities
    | null
    | undefined;

  /**
   * Whether unavailable capabilities should be displayed.
   */
  readonly showUnavailable?: boolean;
}

// =============================================================================
// Capability Definitions
// =============================================================================

const capabilityDefinitions = [
  {
    key: 'canEdit',
    label: 'Edit',
  },
  {
    key: 'canPublish',
    label: 'Publish',
  },
  {
    key: 'canCancel',
    label: 'Cancel',
  },
  {
    key: 'canStart',
    label: 'Start',
  },
  {
    key: 'canRequestCompletion',
    label: 'Request completion',
  },
  {
    key: 'canComplete',
    label: 'Complete',
  },
] as const satisfies ReadonlyArray<{
  key: keyof ProviderJourneyCapabilities;
  label: string;
}>;

// =============================================================================
// Component
// =============================================================================

export function JourneyCapabilityIndicator({
  capabilities,
  showUnavailable = true,
}: JourneyCapabilityIndicatorProps) {
  if (!capabilities) {
    return (
      <div
        role="status"
        className="text-sm text-[var(--foreground-muted)]"
      >
        Capabilities unavailable
      </div>
    );
  }

  const availableCapabilities = capabilityDefinitions.filter(
    ({ key }) => capabilities[key],
  );

  const displayedCapabilities = showUnavailable
    ? capabilityDefinitions
    : availableCapabilities;

  if (displayedCapabilities.length === 0) {
    return (
      <p className="text-sm text-[var(--foreground-muted)]">
        No operations currently available.
      </p>
    );
  }

  return (
    <div
      className="flex flex-wrap items-center gap-2"
      aria-label="Journey operation capabilities"
    >
      {displayedCapabilities.map(({ key, label }) => {
        const available = capabilities[key];

        return (
          <Badge
            key={key}
            variant={available ? 'success' : 'outline'}
            size="sm"
            aria-label={`${label}: ${
              available ? 'available' : 'unavailable'
            }`}
          >
            {label}
          </Badge>
        );
      })}
    </div>
  );
}
