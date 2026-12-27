// -----------------------------------------------------------------------------
// Path: src/app/(authenticated)/my-journeys/[journeyPublicId]/page.tsx
// -----------------------------------------------------------------------------
//
// sisiMove — My Journey Page
// -----------------------------------------------------------------------------
//
// Authenticated owner-facing Journey detail and management workspace.
//
// Responsibilities:
// - establish the authenticated Journey management route;
// - resolve and validate the Journey public ID;
// - provide route-owned publication success navigation;
// - compose the authenticated Journey workspace.
//
// Non-responsibilities:
// - no Journey fetching;
// - no Journey mutations;
// - no Journey lifecycle logic;
// - no Journey editing logic;
// - no operational projection reconstruction;
// - no success-modal state ownership.
//
// MyJourneyWorkspacePanel owns the dedicated authenticated Journey detail
// query and its loading, error and not-found states.
//
// Navigation ownership:
//
//   MyJourneyPage
//       |
//       +-- View My Journeys
//       |       +-- AUTHENTICATED_ROUTES.MY_JOURNEYS
//       |
//       +-- Continue Editing
//               +-- AUTHENTICATED_ROUTES.JOURNEY_CREATE(publicId)
//
// Both destinations remain inside the authenticated Journey namespace.
//
// The public marketplace Journey route is intentionally not used here.
//
// -----------------------------------------------------------------------------

import Link from "next/link";
import { notFound } from "next/navigation";

import {
  MyJourneyWorkspacePanel,
} from "@/components/journey/workspace";

import { AUTHENTICATED_ROUTES } from "@/foundation/routing/authenticated-routes";

// =============================================================================
// Route Props
// =============================================================================

interface MyJourneyPageProps {
  readonly params: Promise<{
    journeyPublicId: string;
  }>;
}

// =============================================================================
// Publication Success Actions
// =============================================================================

interface PublicationSuccessActionsProps {
  readonly journeyPublicId: string;
}

function PublicationSuccessActions({
  journeyPublicId,
}: PublicationSuccessActionsProps) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
      <Link
        href={AUTHENTICATED_ROUTES.MY_JOURNEYS}
        className={[
          "inline-flex",
          "min-h-10",
          "items-center",
          "justify-center",
          "rounded-[var(--radius-md)]",
          "border",
          "border-[var(--border)]",
          "px-4",
          "text-sm",
          "font-medium",
          "text-[var(--foreground)]",
          "transition-colors",
          "hover:bg-[var(--surface-muted)]",
          "focus-visible:outline-2",
          "focus-visible:outline-[var(--brand)]",
          "focus-visible:outline-offset-2",
        ].join(" ")}
      >
        View My Journeys
      </Link>

      <Link
        href={AUTHENTICATED_ROUTES.JOURNEY_CREATE(journeyPublicId)}
        className={[
          "inline-flex",
          "min-h-10",
          "items-center",
          "justify-center",
          "rounded-[var(--radius-md)]",
          "bg-[var(--brand)]",
          "px-4",
          "text-sm",
          "font-medium",
          "text-[var(--brand-foreground)]",
          "transition-opacity",
          "hover:opacity-90",
          "focus-visible:outline-2",
          "focus-visible:outline-[var(--brand)]",
          "focus-visible:outline-offset-2",
        ].join(" ")}
      >
        Continue Editing
      </Link>
    </div>
  );
}

// =============================================================================
// Page
// =============================================================================

export default async function MyJourneyPage({
  params,
}: MyJourneyPageProps) {
  // ---------------------------------------------------------------------------
  // Resolve canonical dynamic route parameter
  // ---------------------------------------------------------------------------

  const { journeyPublicId } = await params;

  // ---------------------------------------------------------------------------
  // Validate route identifier
  // ---------------------------------------------------------------------------

  if (
    typeof journeyPublicId !== "string" ||
    journeyPublicId.trim().length === 0
  ) {
    notFound();
  }

  // ---------------------------------------------------------------------------
  // Authenticated Journey Workspace
  // ---------------------------------------------------------------------------

  return (
    <main className="page-shell">
      <div className="page-container py-6 sm:py-8">
        <div className="mx-auto w-full max-w-5xl">
          <MyJourneyWorkspacePanel
            journeyPublicId={journeyPublicId}
            publicationSuccessActions={
              <PublicationSuccessActions
                journeyPublicId={journeyPublicId}
              />
            }
          />
        </div>
      </div>
    </main>
  );
}
