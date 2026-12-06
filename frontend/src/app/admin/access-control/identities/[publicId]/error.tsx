
'use client';

import {
  useEffect,
} from 'react';

import {
  Button,
} from '@/components/ui';

export interface AdminIdentityDetailsErrorProps {
  readonly error: Error & {
    digest?: string;
  };
  readonly reset: () => void;
}

export default function AdminIdentityDetailsError({
  error,
  reset,
}: AdminIdentityDetailsErrorProps) {
  useEffect(() => {
    console.error(
      'Identity Details route error:',
      error,
    );
  }, [error]);

  return (
    <div className="flex min-h-[50vh] items-center justify-center px-4 py-10">
      <div
        className="w-full max-w-lg space-y-4 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6 text-center"
        role="alert"
      >
        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--foreground)]">
            Unable to display Identity Details
          </h2>

          <p className="text-sm text-[var(--foreground-muted)]">
            An unexpected error occurred while loading this identity.
            Please try again.
          </p>
        </div>

        <Button
          type="button"
          variant="primary"
          onClick={reset}
        >
          Try again
        </Button>
      </div>
    </div>
  );
}
