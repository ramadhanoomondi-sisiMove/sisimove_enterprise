
// -----------------------------------------------------------------------------
// Path: src/app/(authenticated)/my-journeys/[publicId]/messages/error.tsx
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Messages Error Boundary
//
// -----------------------------------------------------------------------------

'use client';

import {
  useEffect,
} from 'react';

import {
  AlertTriangle,
  RefreshCw,
} from 'lucide-react';

import {
  Button,
} from '@/components/ui/button';

import {
  Card,
} from '@/components/ui';

// =============================================================================
// Props
// =============================================================================

interface ProviderJourneyMessagesErrorProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

// =============================================================================
// Component
// =============================================================================

export default function ProviderJourneyMessagesError({
  error,
  reset,
}: ProviderJourneyMessagesErrorProps) {
  useEffect(() => {
    // Keep the error available to the application's error reporting system.
    console.error(
      'Provider Journey Messages Error:',
      error,
    );
  }, [error]);

  return (
    <main className="page-container py-10 sm:py-14">
      <div className="mx-auto max-w-xl">

        <Card
          padding="lg"
          className="text-center"
        >
          <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full bg-[var(--background-muted)]">
            <AlertTriangle
              size={26}
              className="text-[var(--foreground-muted)]"
              aria-hidden="true"
            />
          </div>

          <h1 className="text-xl font-semibold text-[var(--foreground)]">
            Unable to load messages
          </h1>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[var(--foreground-muted)]">
            Something went wrong while loading this
            journey&apos;s messaging workspace. Please
            try again.
          </p>

          {error.digest && (
            <p className="mt-3 text-xs text-[var(--foreground-muted)]">
              Error reference: {error.digest}
            </p>
          )}

          <div className="mt-6 flex justify-center">
            <Button
              type="button"
              variant="primary"
              onClick={reset}
              leadingIcon={
                <RefreshCw size={16} />
              }
            >
              Try again
            </Button>
          </div>
        </Card>

      </div>
    </main>
  );
}
