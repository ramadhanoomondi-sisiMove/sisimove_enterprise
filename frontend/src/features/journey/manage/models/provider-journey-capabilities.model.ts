// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/models/provider-journey-capabilities.model.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Capabilities Model
//
// Responsibilities:
// - represent the actions a provider is allowed to perform on a journey;
// - expose lifecycle-aware capabilities returned by the backend;
// - keep capability information separate from journey lifecycle state;
// - provide a stable frontend contract for permission-aware UI.
//
// Important:
// - Capabilities describe what the provider may do.
// - They do not independently authorize an API request.
// - The backend remains the source of truth for authorization.
//
// -----------------------------------------------------------------------------

import type { JourneyStatus } from './journey-management.enums';

// -----------------------------------------------------------------------------
// Journey capabilities
// -----------------------------------------------------------------------------

export interface ProviderJourneyCapabilities {
  /**
   * Whether the provider may edit journey details.
   */
  readonly canEdit: boolean;

  /**
   * Whether the provider may publish the journey.
   */
  readonly canPublish: boolean;

  /**
   * Whether the provider may cancel the journey.
   */
  readonly canCancel: boolean;

  /**
   * Whether the provider may start the journey.
   */
  readonly canStart: boolean;

  /**
   * Whether the provider may request journey completion.
   */
  readonly canRequestCompletion: boolean;

  /**
   * Whether the provider may confirm journey completion.
   */
  readonly canComplete: boolean;
}

// -----------------------------------------------------------------------------
// Capability evaluation context
// -----------------------------------------------------------------------------

/**
 * Minimal journey context used when presenting lifecycle-aware UI.
 *
 * This is a frontend context model, not an authorization mechanism.
 */
export interface ProviderJourneyCapabilityContext {
  readonly status: JourneyStatus;
  readonly capabilities: ProviderJourneyCapabilities;
}

// -----------------------------------------------------------------------------
// Capability keys
// -----------------------------------------------------------------------------

export type ProviderJourneyCapabilityKey =
  keyof ProviderJourneyCapabilities;

/**
 * Describes a capability together with its current availability.
 */
export interface ProviderJourneyCapabilityState {
  readonly key: ProviderJourneyCapabilityKey;
  readonly available: boolean;
}

// -----------------------------------------------------------------------------
// Capability helpers
// -----------------------------------------------------------------------------

/**
 * Returns whether a specific capability is available.
 */
export function hasProviderJourneyCapability(
  capabilities: ProviderJourneyCapabilities,
  capability: ProviderJourneyCapabilityKey,
): boolean {
  return capabilities[capability];
}

/**
 * Converts the capability object into a stable list of capability states.
 */
export function getProviderJourneyCapabilityStates(
  capabilities: ProviderJourneyCapabilities,
): readonly ProviderJourneyCapabilityState[] {
  return [
    {
      key: 'canEdit',
      available: capabilities.canEdit,
    },
    {
      key: 'canPublish',
      available: capabilities.canPublish,
    },
    {
      key: 'canCancel',
      available: capabilities.canCancel,
    },
    {
      key: 'canStart',
      available: capabilities.canStart,
    },
    {
      key: 'canRequestCompletion',
      available: capabilities.canRequestCompletion,
    },
    {
      key: 'canComplete',
      available: capabilities.canComplete,
    },
  ];
}