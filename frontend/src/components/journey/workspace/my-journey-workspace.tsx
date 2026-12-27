
"use client";

// -----------------------------------------------------------------------------
// sisiMove — My Journey Workspace
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Compose the authenticated Journey detail and management experiences.
// - Provide the same authoritative MyJourney projection to both components.
// - Coordinate management refreshes through the supplied callback.
// - Forward route-owned publication acknowledgement actions.
//
// Non-responsibilities:
// - No Journey query.
// - No Journey API transport implementation.
// - No Journey lifecycle mutation implementation.
// - No Journey editing or persistence implementation.
// - No backend aggregate/entity reconstruction.
// - No lifecycle rules or authorization decisions.
// - No route construction or navigation.
//
// Architecture:
//
//   MyJourneyWorkspacePanel
//             │
//             │ MyJourney
//             ▼
//   MyJourneyWorkspace
//             │
//             ├── MyJourneyDetail
//             │       └── Authenticated Journey information
//             │
//             └── JourneyManagement
//                     ├── JourneyEditorHeader
//                     ├── JourneyActions
//                     ├── JourneyEditor
//                     └── SuccessModal
//
// The workspace is a composition boundary. It does not duplicate the
// responsibilities of the detail or management components.
//
// -----------------------------------------------------------------------------

import type { ReactNode } from "react";

import { cn } from "@/foundation/utils/cn";

import type { MyJourney } from "@/features/journey/models";

import { JourneyManagement } from "../manage/journey-management";
import { MyJourneyDetail } from "../detail/my-journey-detail";

// =============================================================================
// Props
// =============================================================================

export interface MyJourneyWorkspaceProps {
  /**
   * Authoritative authenticated Journey detail projection.
   *
   * The projection is supplied by MyJourneyWorkspacePanel.
   */
  readonly journey: MyJourney;

  /**
   * Refreshes the authenticated Journey detail projection after a successful
   * management mutation.
   *
   * The workspace does not construct or update Journey state locally.
   */
  readonly onRefresh?: () => void | Promise<void>;

  /**
   * Optional actions rendered in the publication success acknowledgement.
   *
   * Navigation is owned by the route/page boundary.
   */
  readonly publicationSuccessActions?: ReactNode;

  /**
   * Optional additional class name.
   */
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function MyJourneyWorkspace({
  journey,
  onRefresh,
  publicationSuccessActions,
  className,
}: MyJourneyWorkspaceProps) {
  // ===========================================================================
  // Render
  // ===========================================================================

  return (
    <div
      className={cn(
        "w-full",
        "space-y-8",
        className,
      )}
    >
      {/* ================================================================= */}
      {/* Authenticated Journey Details                                    */}
      {/* ================================================================= */}

      <section
        aria-label="Journey details"
        className="w-full"
      >
        <MyJourneyDetail
          journey={journey}
        />
      </section>

      {/* ================================================================= */}
      {/* Journey Management                                               */}
      {/* ================================================================= */}

      <section
        aria-label="Journey management"
        className="w-full border-t border-[var(--border)] pt-8"
      >
        <JourneyManagement
          journey={journey}
          onRefresh={onRefresh}
          publicationSuccessActions={publicationSuccessActions}
        />
      </section>
    </div>
  );
}
