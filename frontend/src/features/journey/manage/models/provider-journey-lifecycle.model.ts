// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/models/provider-journey-lifecycle.model.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Lifecycle Model
//
// Responsibilities:
// - represent the lifecycle state of a provider journey;
// - expose lifecycle timestamps returned by the backend;
// - provide a focused lifecycle contract for journey status displays;
// - keep lifecycle data separate from permissions and operational records.
//
// -----------------------------------------------------------------------------

import type { JourneyStatus } from './journey-management.enums';

// -----------------------------------------------------------------------------
// Journey lifecycle
// -----------------------------------------------------------------------------

export interface ProviderJourneyLifecycle {
  /**
   * Current journey lifecycle status.
   */
  readonly status: JourneyStatus;

  /**
   * Timestamp when the journey was published.
   */
  readonly publishedAt: Date | null;

  /**
   * Timestamp when the journey started.
   */
  readonly startedAt: Date | null;

  /**
   * Timestamp when completion was requested.
   */
  readonly completionRequestedAt: Date | null;

  /**
   * Timestamp when the journey was completed.
   */
  readonly completedAt: Date | null;

  /**
   * Timestamp when the journey was cancelled.
   */
  readonly cancelledAt: Date | null;

  /**
   * Timestamp when the journey expired.
   */
  readonly expiredAt: Date | null;
}

// -----------------------------------------------------------------------------
// Lifecycle state
// -----------------------------------------------------------------------------

export interface ProviderJourneyLifecycleState {
  readonly status: JourneyStatus;
  readonly isDraft: boolean;
  readonly isPublished: boolean;
  readonly isBoarding: boolean;
  readonly isInProgress: boolean;
  readonly isCompletionPending: boolean;
  readonly isCompleted: boolean;
  readonly isCancelled: boolean;
  readonly isExpired: boolean;
}

// -----------------------------------------------------------------------------
// Lifecycle helpers
// -----------------------------------------------------------------------------

/**
 * Derives lifecycle flags from the authoritative journey status.
 *
 * This helper does not determine whether an operation is permitted.
 * Use ProviderJourneyCapabilities for permission-aware UI.
 */
export function getProviderJourneyLifecycleState(
  status: JourneyStatus,
): ProviderJourneyLifecycleState {
  return {
    status,
    isDraft: status === 'DRAFT',
    isPublished: status === 'PUBLISHED',
    isBoarding: status === 'BOARDING',
    isInProgress: status === 'IN_PROGRESS',
    isCompletionPending: status === 'COMPLETION_PENDING',
    isCompleted: status === 'COMPLETED',
    isCancelled: status === 'CANCELLED',
    isExpired: status === 'EXPIRED',
  };
}