
/**
 * -----------------------------------------------------------------------------
 * sisiMove — Journey Status Badge
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Present a Journey lifecycle status consistently.
 * - Map authoritative JourneyStatus values to readable labels.
 * - Apply semantic Badge variants from the design system.
 * - Remain a lightweight presentation component.
 *
 * Architecture:
 * - Uses the shared Badge primitive.
 * - Uses the canonical JourneyStatus model.
 * - Does not derive permissions or lifecycle transitions.
 * - Does not introduce domain state or API dependencies.
 *
 * -----------------------------------------------------------------------------
 */

import type {
  HTMLAttributes,
} from 'react';

import {
  Badge,
} from '@/components/ui/badge';

import type {
  BadgeSize,
} from '@/components/ui/badge';

import type {
  BadgeVariant,
} from '@/components/ui/badge';

import type {
  JourneyStatus,
} from '../../models/journey-management.enums';

// =============================================================================
// Types
// =============================================================================

export interface JourneyStatusBadgeProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /**
   * Authoritative Journey lifecycle status.
   */
  readonly status: JourneyStatus;

  /**
   * Badge dimensions.
   */
  readonly size?: BadgeSize;
}

// =============================================================================
// Status Presentation
// =============================================================================

interface JourneyStatusPresentation {
  readonly label: string;
  readonly variant: BadgeVariant;
}

const journeyStatusPresentation: Record<
  JourneyStatus,
  JourneyStatusPresentation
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

export function JourneyStatusBadge({
  status,
  size = 'md',
  className,
  ...props
}: JourneyStatusBadgeProps) {
  const presentation = journeyStatusPresentation[status];

  return (
    <Badge
      {...props}
      variant={presentation.variant}
      size={size}
      className={className}
      aria-label={`Journey status: ${presentation.label}`}
    >
      {presentation.label}
    </Badge>
  );
}
