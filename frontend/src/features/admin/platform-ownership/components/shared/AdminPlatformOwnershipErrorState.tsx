
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Platform Ownership Error State
// -----------------------------------------------------------------------------
//
// Domain-specific error presentation for the Platform Ownership feature.
//
// Responsibilities:
// - Communicate ownership data loading and retrieval failures.
// - Provide contextual error messages.
// - Support retry and optional secondary actions.
// - Reuse the shared design-system ErrorState primitive.
// - Remain presentation-only.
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

// =============================================================================
// Props
// =============================================================================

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
   * Supporting error description.
   */
  description?: string;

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
// Component
// =============================================================================

export function AdminPlatformOwnershipErrorState({
  icon,
  title = 'Unable to load platform ownership',
  description = 'We could not retrieve the platform ownership information. Please try again.',
  retryAction,
  secondaryAction,
  className,
}: AdminPlatformOwnershipErrorStateProps) {
  return (
    <ErrorState
      icon={icon}
      title={title}
      description={description}
      retryAction={retryAction}
      secondaryAction={secondaryAction}
      className={className}
    />
  );
}
