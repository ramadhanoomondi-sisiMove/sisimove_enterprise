'use client';

import { useMemo } from 'react';

import {
  getProviderJourneyCapabilityStates,
  hasProviderJourneyCapability,
} from '../models/provider-journey-capabilities.model';

import type {
  ProviderJourneyCapabilities,
  ProviderJourneyCapabilityKey,
  ProviderJourneyCapabilityState,
} from '../models/provider-journey-capabilities.model';

// =============================================================================
// Options
// =============================================================================

export interface UseProviderJourneyCapabilitiesOptions {
  /**
   * Capabilities returned by the backend for this journey.
   *
   * Pass null while the journey details are unavailable.
   */
  readonly capabilities: ProviderJourneyCapabilities | null | undefined;
}

// =============================================================================
// Hook
// =============================================================================

export function useProviderJourneyCapabilities({
  capabilities,
}: UseProviderJourneyCapabilitiesOptions) {
  const states = useMemo<readonly ProviderJourneyCapabilityState[]>(
    () =>
      capabilities
        ? getProviderJourneyCapabilityStates(capabilities)
        : [],
    [capabilities],
  );

  const hasCapability = (
    capability: ProviderJourneyCapabilityKey,
  ): boolean =>
    capabilities
      ? hasProviderJourneyCapability(capabilities, capability)
      : false;

  return {
    capabilities: capabilities ?? null,
    states,

    isAvailable: capabilities !== null && capabilities !== undefined,

    hasCapability,

    canEdit: hasCapability('canEdit'),
    canPublish: hasCapability('canPublish'),
    canCancel: hasCapability('canCancel'),
    canStart: hasCapability('canStart'),
    canRequestCompletion: hasCapability('canRequestCompletion'),
    canComplete: hasCapability('canComplete'),
  };
}