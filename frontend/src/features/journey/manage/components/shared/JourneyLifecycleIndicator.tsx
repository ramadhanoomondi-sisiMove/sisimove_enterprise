
/**
 * -----------------------------------------------------------------------------
 * sisiMove — Journey Lifecycle Indicator
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Display the current Journey lifecycle phase.
 * - Communicate the Journey's lifecycle state clearly.
 * - Reuse the shared Badge primitive.
 *
 * Architecture:
 * - Presentation only.
 * - Uses the ProviderJourneyLifecycleState model.
 * - Does not infer operation permissions.
 * - Does not execute lifecycle transitions.
 * - Does not introduce external dependencies.
 *
 * -----------------------------------------------------------------------------
 */

import {
  Badge,
} from '@/components/ui';

import type {
  BadgeVariant,
} from '@/components/ui';

import type {
  ProviderJourneyLifecycleState,
} from '../../models/provider-journey-lifecycle.model';

// =============================================================================
// Types
// =============================================================================

export interface JourneyLifecycleIndicatorProps {
  /**
   * Lifecycle state derived from the Journey status.
   */
  readonly lifecycle:
    | ProviderJourneyLifecycleState
    | null
    | undefined;

  /**
   * Whether to display a descriptive label.
   */
  readonly showLabel?: boolean;
}

// =============================================================================
// Lifecycle Presentation
// =============================================================================

const lifecyclePresentation: Record<
  ProviderJourneyLifecycleState['status'],
  {
    label: string;
    variant: BadgeVariant;
  }
> = {
  DRAFT: {
    label: 'Draft',
    variant: 'default',
  },
  PUBLISHED: {
    label: 'Published',
    variant: 'success',
  },
  FULL: {
    label: 'Full',
    variant: 'warning',
  },
  BOARDING: {
    label: 'Boarding',
    variant: 'brand',
  },
  IN_PROGRESS: {
    label: 'In progress',
    variant: 'brand',
  },
  COMPLETION_PENDING: {
    label: 'Completion pending',
    variant: 'warning',
  },
  COMPLETED: {
    label: 'Completed',
    variant: 'success',
  },
  CANCELLED: {
    label: 'Cancelled',
    variant: 'danger',
  },
  EXPIRED: {
    label: 'Expired',
    variant: 'default',
  },
};

// =============================================================================
// Component
// =============================================================================

export function JourneyLifecycleIndicator({
  lifecycle,
  showLabel = true,
}: JourneyLifecycleIndicatorProps) {
  if (!lifecycle) {
    return (
      <Badge
        variant="outline"
        size="sm"
      >
        Lifecycle unavailable
      </Badge>
    );
  }

  const presentation =
    lifecyclePresentation[lifecycle.status];

  return (
    <Badge
      variant={presentation.variant}
      size="sm"
      aria-label={`Journey lifecycle: ${presentation.label}`}
    >
      {showLabel
        ? presentation.label
        : lifecycle.status}
    </Badge>
  );
}
