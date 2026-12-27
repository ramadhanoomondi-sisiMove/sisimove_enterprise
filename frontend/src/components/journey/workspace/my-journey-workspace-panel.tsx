
"use client";

// -----------------------------------------------------------------------------
// sisiMove — My Journey Workspace Panel
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Load the authenticated provider's detailed Journey projection.
// - Own the single-Journey detail query boundary.
// - Handle invalid identifier, loading, error and not-found states.
// - Provide the authoritative Journey projection to MyJourneyWorkspace.
// - Coordinate projection refreshes after successful management mutations.
// - Forward route-owned publication acknowledgement actions.
//
// Non-responsibilities:
// - No Journey API transport implementation.
// - No Journey lifecycle mutation implementation.
// - No Journey editing or persistence implementation.
// - No backend aggregate/entity reconstruction.
// - No lifecycle rules or authorization decisions.
// - No route construction or navigation.
//
// Architecture:
//
//   Authenticated Journey Route
//             │
//             ▼
//   MyJourneyWorkspacePanel
//             │
//             ├── useMyJourneyDetails(publicId)
//             │
//             ├── Loading / Error / Not Found
//             │
//             ▼
//   MyJourneyWorkspace
//             │
//             ├── MyJourneyDetail
//             │
//             └── JourneyManagement
//                      │
//                      └── onRefresh()
//
// The dedicated authenticated detail endpoint supplies the enriched MyJourney
// projection. This panel does not combine the collection query with separate
// cross-domain queries.
//
// -----------------------------------------------------------------------------

import type { ReactNode } from "react";

import { ErrorState, Spinner } from "@/components/ui";
import { cn } from "@/foundation/utils/cn";

import { useMyJourneyDetails } from "@/features/journey/hooks/queries/use-my-journey-details";

import { MyJourneyWorkspace } from "./my-journey-workspace";

// =============================================================================
// Props
// =============================================================================

export interface MyJourneyWorkspacePanelProps {
  /**
   * Public identifier of the Journey being viewed and managed.
   *
   * The authenticated backend resolves the provider identity from the
   * authenticated session and verifies Journey ownership.
   */
  readonly journeyPublicId: string;

  /**
   * Optional actions rendered in the publication success acknowledgement.
   *
   * Navigation remains owned by the route/page boundary.
   */
  readonly publicationSuccessActions?: ReactNode;

  /**
   * Optional additional class name.
   */
  readonly className?: string;
}

// =============================================================================
// Loading State
// =============================================================================

function MyJourneyWorkspaceLoadingState() {
  return (
    <div
      className={cn(
        "flex",
        "min-h-64",
        "items-center",
        "justify-center",
        "rounded-[var(--radius-lg)]",
        "border",
        "border-[var(--border)]",
        "bg-[var(--surface)]",
        "shadow-[var(--shadow-sm)]",
      )}
      role="status"
      aria-label="Loading Journey workspace"
    >
      <div className="flex items-center gap-3">
        <Spinner size="md" />

        <span className="text-sm text-[var(--foreground-muted)]">
          Loading Journey workspace…
        </span>
      </div>
    </div>
  );
}

// =============================================================================
// Component
// =============================================================================

export function MyJourneyWorkspacePanel({
  journeyPublicId,
  publicationSuccessActions,
  className,
}: MyJourneyWorkspacePanelProps) {
  const normalizedJourneyPublicId = journeyPublicId.trim();

  // ===========================================================================
  // Authenticated Journey Details Query
  // ===========================================================================
  //
  // The dedicated details hook retrieves the enriched authenticated Journey
  // projection from:
  //
  //   GET /journeys/me/:journeyPublicId
  //
  // The hook must execute unconditionally before conditional rendering.
  //
  // ===========================================================================

  const {
    journey,
    isLoading,
    error,
    refetch,
  } = useMyJourneyDetails(normalizedJourneyPublicId);

  // ===========================================================================
  // Invalid Identifier
  // ===========================================================================

  if (normalizedJourneyPublicId.length === 0) {
    return (
      <div className={className}>
        <ErrorState
          title="Journey unavailable"
          description="A valid Journey identifier is required."
        />
      </div>
    );
  }

  // ===========================================================================
  // Loading
  // ===========================================================================

  if (isLoading) {
    return (
      <div className={className}>
        <MyJourneyWorkspaceLoadingState />
      </div>
    );
  }

  // ===========================================================================
  // Error
  // ===========================================================================

  if (error !== null) {
    return (
      <div className={className}>
        <ErrorState
          title="Unable to load Journey workspace"
          description={error.message}
          retryAction={{
            label: "Try Again",
            onClick: async () => {
              await refetch();
            },
          }}
        />
      </div>
    );
  }

  // ===========================================================================
  // Not Found
  // ===========================================================================
  //
  // A successful query without a Journey projection is handled separately
  // from a transport or query error.
  //
  // MyJourneyWorkspace must never receive a missing Journey projection.
  //
  // ===========================================================================

  if (journey === null) {
    return (
      <div className={className}>
        <ErrorState
          title="Journey not found"
          description="This Journey could not be found or is no longer available to you."
          retryAction={{
            label: "Try Again",
            onClick: async () => {
              await refetch();
            },
          }}
        />
      </div>
    );
  }

  // ===========================================================================
  // Loaded Workspace
  // ===========================================================================

  return (
    <div className={className}>
      <MyJourneyWorkspace
        journey={journey}
        onRefresh={refetch}
        publicationSuccessActions={publicationSuccessActions}
      />
    </div>
  );
}
