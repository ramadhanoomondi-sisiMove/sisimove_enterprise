
 // -----------------------------------------------------------------------------
 // sisiMove — Public Asset Hook
 // -----------------------------------------------------------------------------
 //
 // React hook for resolving one publicly renderable Asset.
 //
 // The hook owns the asynchronous lifecycle required to expose a PublicAsset
 // to a React component.
 //
 // Asset reference resolution is delegated to the API adapter:
 //
 //     usePublicAsset()
 //           │
 //           ▼
 //     getPublicAsset()
 //           │
 //           ▼
 //     GET /assets/public/:assetPublicId/reference
 //           │
 //           ▼
 //       PublicAsset
 //           │
 //           └── url
 //                 │
 //                 ▼
 //           Browser requests Asset content
 //
 // The hook does NOT:
 //
 // - call fetch directly;
 // - construct storage URLs;
 // - access Asset infrastructure;
 // - perform Asset authorization;
 // - mirror Asset domain state;
 // - transform storage metadata;
 // - duplicate API transport logic.
 //
 // The Asset binary is requested independently by the browser through
 // PublicAsset.url.
 //
 // -----------------------------------------------------------------------------
 // ARCHITECTURAL RESPONSIBILITY
 // -----------------------------------------------------------------------------
 //
 // This hook resolves one independently referenced public Asset.
 //
 // It is not responsible for composing multiple Assets belonging to a
 // larger read model.
 //
 // For example, a public Journey read model should ideally provide:
 //
 //     Journey
 //     ├── provider.avatar
 //     ├── trust.badges[].asset
 //     ├── vehicle.asset
 //     └── journey.assets[]
 //
 // as resolved PublicAsset representations where appropriate.
 //
 // -----------------------------------------------------------------------------
 // OPTIONAL REFERENCES
 // -----------------------------------------------------------------------------
 //
 // When no reference is supplied:
 //
 //     usePublicAsset(undefined)
 //
 // the hook returns:
 //
 //     {
 //       asset: null,
 //       isLoading: false,
 //       error: null,
 //     }
 //
 // No HTTP request is made.
 //
 // -----------------------------------------------------------------------------

'use client';

import {
  useEffect,
  useState,
} from 'react';

import {
  getPublicAsset,
} from '../api';

import type {
  PublicAsset,
} from '../models';

// =============================================================================
// Internal State
// =============================================================================
//
// The requested publicId is stored alongside the resolution result.
//
// The `resolved` flag distinguishes:
//
// - an Asset reference that has not yet completed resolution;
// - a successfully resolved Asset;
// - a failed resolution.
//
// This also ensures the initial render correctly reports loading instead of
// incorrectly reporting a completed request with a null Asset.
//
// =============================================================================

interface PublicAssetState {
  publicId: string;
  resolved: boolean;
  asset: PublicAsset | null;
  error: Error | null;
}

// =============================================================================
// Public Hook Result
// =============================================================================

export interface UsePublicAssetResult {
  /**
   * Resolved public Asset representation.
   *
   * Null when no reference exists, while resolution is pending,
   * or when resolution fails.
   */
  asset: PublicAsset | null;

  /**
   * Whether the current Asset reference is being resolved.
   */
  isLoading: boolean;

  /**
   * Error produced while resolving the current Asset reference.
   */
  error: Error | null;
}

// =============================================================================
// Hook
// =============================================================================

/**
 * Resolves one publicly renderable Asset representation.
 *
 * Resolution is performed only when a non-empty public Asset identifier
 * is supplied.
 *
 * @param publicId
 * Opaque public Asset identifier.
 *
 * @returns
 * Public Asset resolution state.
 */
export function usePublicAsset(
  publicId: string | null | undefined,
): UsePublicAssetResult {
  const normalizedPublicId = publicId?.trim() ?? '';

  const [state, setState] = useState<PublicAssetState>(() => ({
    publicId: normalizedPublicId,
    resolved: false,
    asset: null,
    error: null,
  }));

  useEffect(() => {
    if (normalizedPublicId.length === 0) {
      return;
    }

    let cancelled = false;

    void getPublicAsset(normalizedPublicId)
      .then((resolvedAsset) => {
        if (cancelled) {
          return;
        }

        setState({
          publicId: normalizedPublicId,
          resolved: true,
          asset: resolvedAsset,
          error: null,
        });
      })
      .catch((cause: unknown) => {
        if (cancelled) {
          return;
        }

        const resolvedError =
          cause instanceof Error
            ? cause
            : new Error('Failed to resolve public Asset.');

        setState({
          publicId: normalizedPublicId,
          resolved: true,
          asset: null,
          error: resolvedError,
        });
      });

    return () => {
      cancelled = true;
    };
  }, [normalizedPublicId]);

  // ---------------------------------------------------------------------------
  // No Asset reference
  // ---------------------------------------------------------------------------

  if (normalizedPublicId.length === 0) {
    return {
      asset: null,
      isLoading: false,
      error: null,
    };
  }

  // ---------------------------------------------------------------------------
  // Requested reference differs from the stored resolution
  // ---------------------------------------------------------------------------
  //
  // Do not expose a previously resolved Asset for a different publicId.
  //
  // This also correctly handles the first render: the initial state is
  // unresolved, so the hook reports loading until the effect completes.
  //
  if (
    state.publicId !== normalizedPublicId ||
    !state.resolved
  ) {
    return {
      asset: null,
      isLoading: true,
      error: null,
    };
  }

  // ---------------------------------------------------------------------------
  // Current request has completed
  // ---------------------------------------------------------------------------

  return {
    asset: state.asset,
    isLoading: false,
    error: state.error,
  };
}
