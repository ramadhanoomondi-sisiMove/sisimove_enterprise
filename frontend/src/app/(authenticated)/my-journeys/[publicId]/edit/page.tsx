
'use client';

// -----------------------------------------------------------------------------
// Path: src/app/(authenticated)/my-journeys/[publicId]/edit/page.tsx
// -----------------------------------------------------------------------------
//
// sisiMove — Edit My Journey
//
// Responsibilities:
// - resolve the Journey public identifier from the dynamic route;
// - retrieve the Journey through the existing useMyJourney query hook;
// - coordinate loading, error and not-found states;
// - render the existing JourneyEditor;
// - provide post-publication navigation actions.
//
// Architecture:
// - Client route component.
// - Uses the canonical [publicId] route parameter.
// - Reuses existing Journey query and editor components.
// - Parent Journey Management layout owns shared navigation and branding.
// - Does not duplicate API communication or Journey model definitions.
//
// -----------------------------------------------------------------------------

import {
  ArrowLeft,
  AlertCircle,
  LoaderCircle,
  RefreshCw,
} from 'lucide-react';

import {
  useParams,
  useRouter,
} from 'next/navigation';

import {
  JourneyEditor,
} from '@/components/journey/manage';

import {
  useMyJourney,
} from '@/features/journey/hooks/queries/use-my-journey';

import {
  AUTHENTICATED_ROUTES,
} from '@/foundation/routing';

// =============================================================================
// Component
// =============================================================================

export default function EditMyJourneyPage() {
  const params = useParams<{
    publicId: string;
  }>();

  const router = useRouter();

  // ---------------------------------------------------------------------------
  // Route identity
  // ---------------------------------------------------------------------------

  const journeyPublicId =
    typeof params.publicId === 'string'
      ? params.publicId.trim()
      : '';

  // ---------------------------------------------------------------------------
  // Journey query
  // ---------------------------------------------------------------------------

  const {
    journey,
    isLoading,
    error,
    refetch,
  } = useMyJourney(journeyPublicId);

  // ---------------------------------------------------------------------------
  // Shared page surface
  // ---------------------------------------------------------------------------

  const pageClassName = 'min-w-0 space-y-5';

  // ---------------------------------------------------------------------------
  // Invalid route identity
  // ---------------------------------------------------------------------------

  if (!journeyPublicId) {
    return (
      <section
        className={pageClassName}
        aria-label="Edit journey"
      >
        <div
          role="alert"
          className="
            flex items-start gap-3
            rounded-xl
            border border-[var(--danger)]/20
            bg-[var(--danger-soft)]
            p-4
          "
        >
          <AlertCircle
            size={19}
            className="mt-0.5 shrink-0 text-[var(--danger)]"
          />

          <div>
            <h2 className="text-sm font-semibold text-[var(--foreground)]">
              Journey identifier missing
            </h2>

            <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
              A valid Journey public ID is required to edit this journey.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            router.push(AUTHENTICATED_ROUTES.MY_JOURNEYS);
          }}
          className="
            inline-flex min-h-10 items-center gap-2
            text-sm font-medium
            text-[var(--brand)]
            transition-colors
            hover:text-[var(--brand-hover)]
          "
        >
          <ArrowLeft size={15} />
          Back to My Journeys
        </button>
      </section>
    );
  }

  // ---------------------------------------------------------------------------
  // Loading
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return (
      <section
        aria-label="Loading journey editor"
        aria-live="polite"
        className="
          flex min-h-[280px]
          flex-col items-center justify-center
          rounded-2xl
          border border-[var(--border)]
          bg-[var(--surface)]
          px-6 py-12
          text-center
          shadow-sm
        "
      >
        <div
          className="
            flex size-12 items-center justify-center
            rounded-xl
            bg-[var(--brand-soft)]
            text-[var(--brand)]
          "
        >
          <LoaderCircle
            size={24}
            className="animate-spin"
          />
        </div>

        <h2 className="mt-4 text-base font-semibold text-[var(--foreground)]">
          Loading journey editor
        </h2>

        <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
          Retrieving your journey information...
        </p>
      </section>
    );
  }

  // ---------------------------------------------------------------------------
  // Error
  // ---------------------------------------------------------------------------

  if (error) {
    return (
      <section
        aria-label="Journey loading error"
        className="
          rounded-2xl
          border border-[var(--border)]
          bg-[var(--surface)]
          p-6
          shadow-sm
        "
      >
        <div className="flex items-start gap-3">
          <div
            className="
              flex size-10 shrink-0 items-center justify-center
              rounded-xl
              bg-[var(--danger-soft)]
              text-[var(--danger)]
            "
          >
            <AlertCircle size={20} />
          </div>

          <div className="min-w-0">
            <h2 className="text-base font-semibold text-[var(--foreground)]">
              Unable to load journey
            </h2>

            <p
              role="alert"
              className="mt-1 text-sm leading-relaxed text-[var(--foreground-secondary)]"
            >
              {error.message}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              void refetch();
            }}
            className="
              inline-flex min-h-10 items-center gap-2
              rounded-lg
              bg-[var(--brand)]
              px-4 py-2
              text-sm font-medium
              text-[var(--brand-foreground)]
              transition-colors
              hover:bg-[var(--brand-hover)]
              focus-visible:outline-2
              focus-visible:outline-[var(--brand)]
              focus-visible:outline-offset-2
            "
          >
            <RefreshCw size={15} />
            Try again
          </button>

          <button
            type="button"
            onClick={() => {
              router.push(AUTHENTICATED_ROUTES.MY_JOURNEYS);
            }}
            className="
              inline-flex min-h-10 items-center gap-2
              rounded-lg
              border border-[var(--border)]
              bg-[var(--surface)]
              px-4 py-2
              text-sm font-medium
              text-[var(--foreground)]
              transition-colors
              hover:bg-[var(--background-subtle)]
            "
          >
            <ArrowLeft size={15} />
            My Journeys
          </button>
        </div>
      </section>
    );
  }

  // ---------------------------------------------------------------------------
  // Not found
  // ---------------------------------------------------------------------------

  if (!journey) {
    return (
      <section
        aria-label="Journey not found"
        className="
          rounded-2xl
          border border-[var(--border)]
          bg-[var(--surface)]
          p-6
          shadow-sm
        "
      >
        <div className="flex items-start gap-3">
          <div
            className="
              flex size-10 shrink-0 items-center justify-center
              rounded-xl
              bg-[var(--warning-soft)]
              text-[var(--warning)]
            "
          >
            <AlertCircle size={20} />
          </div>

          <div>
            <h2 className="text-base font-semibold text-[var(--foreground)]">
              Journey not found
            </h2>

            <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
              The requested journey could not be found or is no longer available.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            router.push(AUTHENTICATED_ROUTES.MY_JOURNEYS);
          }}
          className="
            mt-5 inline-flex min-h-10 items-center gap-2
            rounded-lg
            bg-[var(--brand)]
            px-4 py-2
            text-sm font-medium
            text-[var(--brand-foreground)]
            transition-colors
            hover:bg-[var(--brand-hover)]
          "
        >
          <ArrowLeft size={15} />
          Back to My Journeys
        </button>
      </section>
    );
  }

  // ---------------------------------------------------------------------------
  // Post-publication navigation
  // ---------------------------------------------------------------------------

  const publishedActions = (
    <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
      <button
        type="button"
        onClick={() => {
          router.push(AUTHENTICATED_ROUTES.MY_JOURNEYS);
        }}
        className="
          inline-flex min-h-10 items-center justify-center
          rounded-lg
          border border-[var(--border)]
          bg-[var(--surface)]
          px-4 py-2
          text-sm font-medium
          text-[var(--foreground)]
          transition-colors
          hover:bg-[var(--background-subtle)]
          focus-visible:outline-2
          focus-visible:outline-[var(--brand)]
          focus-visible:outline-offset-2
        "
      >
        View My Journeys
      </button>

      <button
        type="button"
        onClick={() => {
          router.push(
            `/journeys/${encodeURIComponent(journey.publicId)}`,
          );
        }}
        className="
          inline-flex min-h-10 items-center justify-center
          rounded-lg
          bg-[var(--brand)]
          px-4 py-2
          text-sm font-medium
          text-[var(--brand-foreground)]
          transition-colors
          hover:bg-[var(--brand-hover)]
          focus-visible:outline-2
          focus-visible:outline-[var(--brand)]
          focus-visible:outline-offset-2
        "
      >
        View Published Journey
      </button>
    </div>
  );

  // ---------------------------------------------------------------------------
  // Journey editor
  // ---------------------------------------------------------------------------

  return (
    <div className={pageClassName}>

      {/* Editor heading */}

      <div
        className="
          flex flex-col gap-3
          sm:flex-row
          sm:items-center
          sm:justify-between
        "
      >
        <div>
          <p
            className="
              text-xs font-semibold uppercase
              tracking-[0.12em]
              text-[var(--brand)]
            "
          >
            Journey editor
          </p>

          <h2
            className="
              mt-1
              text-lg font-semibold
              tracking-tight
              text-[var(--foreground)]
            "
          >
            Edit your journey
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            Update your journey details, route, schedule and pricing.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            router.push(
              AUTHENTICATED_ROUTES.MY_JOURNEY_MANAGEMENT(
                journeyPublicId,
              ),
            );
          }}
          className="
            inline-flex min-h-9 shrink-0
            items-center justify-center gap-2
            rounded-lg
            border border-[var(--border)]
            bg-[var(--surface)]
            px-3 py-2
            text-sm font-medium
            text-[var(--foreground-secondary)]
            transition-colors
            hover:border-[var(--brand)]
            hover:bg-[var(--brand-soft)]
            hover:text-[var(--brand)]
          "
        >
          <ArrowLeft size={15} />
          Back to overview
        </button>
      </div>

      {/* Existing Journey Editor */}

      <JourneyEditor
        journey={journey}
        onChanged={refetch}
        showPublishAction
        publishedActions={publishedActions}
      />
    </div>
  );
}
