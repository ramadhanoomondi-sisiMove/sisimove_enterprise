// -----------------------------------------------------------------------------
// Path: src/app/(provider)/journey-management/activity/error.tsx
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Activity Error Boundary
//
// Responsibilities:
// - catch errors occurring within the provider journey activity route;
// - provide a clear and user-friendly recovery experience;
// - allow users to retry rendering the activity page;
// - preserve the surrounding provider dashboard layout;
// - avoid exposing internal errors or sensitive implementation details.
//
// -----------------------------------------------------------------------------

"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";

interface ActivityErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ActivityError({
  error,
  reset,
}: ActivityErrorProps) {
  useEffect(() => {
    console.error(
      "[Provider Journey Activity] Route error:",
      {
        message: error.message,
        digest: error.digest,
      },
    );
  }, [error]);

  return (
    <section
      role="alert"
      aria-labelledby="activity-error-title"
      className="flex min-h-[420px] w-full items-center justify-center px-4 py-12"
    >
      <div className="flex w-full max-w-lg flex-col items-center text-center">
        <div
          aria-hidden="true"
          className="mb-6 flex size-16 items-center justify-center rounded-2xl border border-destructive/20 bg-destructive/10"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-destructive"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v4" />
            <path d="M12 16h.01" />
          </svg>
        </div>

        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Journey activity
        </p>

        <h1
          id="activity-error-title"
          className="text-2xl font-semibold tracking-tight text-foreground"
        >
          Unable to load activity
        </h1>

        <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
          Something went wrong while loading your journey
          activity. Your journey information has not been
          intentionally changed. Please try again.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Button
            type="button"
            onClick={reset}
          >
            Try again
          </Button>
        </div>

        {error.digest && (
          <p className="mt-6 text-xs text-muted-foreground">
            Reference: {error.digest}
          </p>
        )}
      </div>
    </section>
  );
}