'use client';

// -----------------------------------------------------------------------------
// sisiMove — Owner Asset Content Hook
// -----------------------------------------------------------------------------
//
// Authenticated retrieval of Asset content belonging to the current Identity.
//
// Responsibilities:
//
// - Retrieve owner-authorized Asset content.
// - Manage content loading and error states.
// - Create browser object URLs.
// - Revoke object URLs when no longer needed.
// - Support explicit content reload.
//
// SECURITY
//
// The component supplies only the Asset public ID.
//
// The backend derives the authenticated Identity and verifies ownership.
//
// -----------------------------------------------------------------------------

import {
  useCallback,
  useEffect,
  useState,
} from 'react';

import {
  getMyAssetContent,
} from '../api';

// =============================================================================
// Types
// =============================================================================

export interface UseOwnerAssetContentState {
  readonly url: string | null;
  readonly isLoading: boolean;
  readonly error: Error | null;
}

export interface UseOwnerAssetContentActions {
  readonly reload: () => void;
  readonly clearError: () => void;
}

export interface UseOwnerAssetContentResult
  extends UseOwnerAssetContentState,
    UseOwnerAssetContentActions {}

// =============================================================================
// Error Normalization
// =============================================================================

function toOwnerAssetContentError(
  error: unknown,
): Error {
  if (error instanceof Error) {
    return error;
  }

  if (typeof error === 'string') {
    return new Error(error);
  }

  return new Error(
    'Unable to retrieve this Asset content.',
  );
}


interface OwnerAssetContentResultState {
  readonly assetPublicId: string;
  readonly reloadVersion: number;
  readonly url: string | null;
  readonly error: Error | null;
}

// =============================================================================
// Hook
// =============================================================================

export function useOwnerAssetContent(
  assetPublicId: string | null | undefined,
): UseOwnerAssetContentResult {
  const normalizedAssetPublicId =
    typeof assetPublicId === 'string' &&
    assetPublicId.trim().length > 0
      ? assetPublicId.trim()
      : null;

  const [reloadVersion, setReloadVersion] = useState(0);

  const [result, setResult] =
    useState<OwnerAssetContentResultState | null>(null);

  const [isLoading, setIsLoading] = useState(false);

  // ---------------------------------------------------------------------------
  // Reload
  // ---------------------------------------------------------------------------

  const reload = useCallback((): void => {
    setReloadVersion((current) => current + 1);
  }, []);

  // ---------------------------------------------------------------------------
  // Clear Error
  // ---------------------------------------------------------------------------

  const clearError = useCallback((): void => {
    setResult((current) => {
      if (current === null) {
        return current;
      }

      return {
        ...current,
        error: null,
      };
    });
  }, []);

  // ---------------------------------------------------------------------------
  // Retrieve Content
  // ---------------------------------------------------------------------------

  useEffect(() => {
    if (normalizedAssetPublicId === null) {
      return;
    }

    let cancelled = false;
    let objectUrl: string | null = null;

    const loadContent = async (): Promise<void> => {
      setIsLoading(true);

      try {
        const content = await getMyAssetContent(
          normalizedAssetPublicId,
        );

        if (cancelled) {
          return;
        }

        objectUrl = URL.createObjectURL(content);

        setResult({
          assetPublicId: normalizedAssetPublicId,
          reloadVersion,
          url: objectUrl,
          error: null,
        });
      } catch (cause: unknown) {
        if (cancelled) {
          return;
        }

        setResult({
          assetPublicId: normalizedAssetPublicId,
          reloadVersion,
          url: null,
          error: toOwnerAssetContentError(cause),
        });
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    void loadContent();

    return () => {
      cancelled = true;

      if (objectUrl !== null) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [
    normalizedAssetPublicId,
    reloadVersion,
  ]);

  // ---------------------------------------------------------------------------
  // Derived State
  // ---------------------------------------------------------------------------

  const resultMatchesCurrentRequest =
    normalizedAssetPublicId !== null &&
    result?.assetPublicId === normalizedAssetPublicId &&
    result.reloadVersion === reloadVersion;

  const url = resultMatchesCurrentRequest
    ? result.url
    : null;

  const error = resultMatchesCurrentRequest
    ? result.error
    : null;

  const isCurrentResultLoading =
    normalizedAssetPublicId !== null &&
    !resultMatchesCurrentRequest;

  return {
    url,
    isLoading: isCurrentResultLoading || isLoading,
    error,
    reload,
    clearError,
  };
}

export default useOwnerAssetContent;
