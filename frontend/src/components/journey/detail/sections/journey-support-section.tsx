
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Journey Support Section
// -----------------------------------------------------------------------------
//
// Presents Support Cases associated with an authenticated Journey.
//
// Responsibilities:
// - display Journey-associated Support Case summaries;
// - retrieve the full Support Case from the Support bounded context;
// - display the Support Case conversation;
// - provide the existing Support Case message composer.
//
// Non-responsibilities:
// - no Support Case creation;
// - no Support Case lifecycle mutations;
// - no internal Support notes;
// - no independent Journey query;
// - no reconstruction of a Support Case from the Journey projection.
//
// Support remains authoritative for its aggregate and child records.
//
// -----------------------------------------------------------------------------

import type { HTMLAttributes } from 'react';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { cn } from '@/foundation/utils/cn';

// -----------------------------------------------------------------------------
// Journey Models
// -----------------------------------------------------------------------------

import type { MyJourney } from "@/features/journey/models";

// -----------------------------------------------------------------------------
// Support Models, Hooks and Components
// -----------------------------------------------------------------------------

import {
  useSupportCase,
} from '@/features/support-case/hooks';

import {
  SupportCaseConversation,
  SupportCaseMessageComposer,
} from '@/components/support-case';

// =============================================================================
// Props
// =============================================================================

export interface JourneySupportSectionProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  readonly journey: MyJourney;
  readonly currentMemberPublicId?: string;
}

// =============================================================================
// Support Case Workspace
// =============================================================================

function JourneySupportCaseWorkspace({
  supportCasePublicId,
  currentMemberPublicId,
}: {
  readonly supportCasePublicId: string;
  readonly currentMemberPublicId?: string;
}) {
  const {
    data: supportCase,
    isLoading,
    isError,
    error,
    refetch,
  } = useSupportCase(supportCasePublicId);

  if (isLoading) {
    return (
      <div
        role="status"
        className="rounded-[var(--radius-lg)] border border-[var(--border)] p-4"
      >
        <p className="text-sm text-[var(--foreground-muted)]">
          Loading Support Case…
        </p>
      </div>
    );
  }

  if (isError) {
    return (
      <div
        role="alert"
        className="rounded-[var(--radius-lg)] border border-[var(--border)] p-4"
      >
        <p className="text-sm font-medium text-[var(--foreground)]">
          Unable to load this Support Case.
        </p>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          {error instanceof Error
            ? error.message
            : 'An unexpected error occurred.'}
        </p>

        <button
          type="button"
          onClick={() => void refetch()}
          className="mt-3 text-sm font-semibold text-[var(--primary)] hover:underline"
        >
          Try again
        </button>
      </div>
    );
  }

  if (!supportCase) {
    return (
      <div className="rounded-[var(--radius-lg)] border border-[var(--border)] p-4">
        <p className="text-sm text-[var(--foreground-muted)]">
          This Support Case is currently unavailable.
        </p>
      </div>
    );
  }

  return (
    <div className="min-w-0 space-y-4">
      {/* ----------------------------------------------------------------- */}
      {/* Support Case Summary                                              */}
      {/* ----------------------------------------------------------------- */}

      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="break-words text-base font-semibold text-[var(--foreground)]">
            {supportCase.subject}
          </h3>

          <p className="mt-1 text-xs text-[var(--foreground-muted)]">
            Case reference: {supportCase.publicId}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="rounded-full border border-[var(--border)] bg-[var(--background-subtle)] px-3 py-1 text-xs font-medium text-[var(--foreground-secondary)]">
            {supportCase.status}
          </span>

          <span className="rounded-full border border-[var(--border)] bg-[var(--background-subtle)] px-3 py-1 text-xs font-medium text-[var(--foreground-secondary)]">
            {supportCase.priority}
          </span>
        </div>
      </header>

      {supportCase.description && (
        <p className="whitespace-pre-wrap text-sm text-[var(--foreground-secondary)]">
          {supportCase.description}
        </p>
      )}

      {/* ----------------------------------------------------------------- */}
      {/* Support Conversation                                              */}
      {/* ----------------------------------------------------------------- */}

      <div className="min-w-0 border-t border-[var(--border)] pt-4">
        <SupportCaseConversation
          supportCase={supportCase}
        />
      </div>

      {/* ----------------------------------------------------------------- */}
      {/* Support Message Composer                                          */}
      {/* ----------------------------------------------------------------- */}

      {currentMemberPublicId ? (
        <SupportCaseMessageComposer
          supportCase={supportCase}
          senderPublicId={currentMemberPublicId}
        />
      ) : (
        <p className="rounded-[var(--radius-md)] bg-[var(--background-subtle)] p-3 text-sm text-[var(--foreground-muted)]">
          Your authenticated identity is not available yet. Messaging will
          become available when identity information has loaded.
        </p>
      )}
    </div>
  );
}

// =============================================================================
// Component
// =============================================================================

export function JourneySupportSection({
  journey,
  currentMemberPublicId,
  className,
  ...props
}: JourneySupportSectionProps) {
  const supportCases = journey.supportCases;

  return (
    <section
      {...props}
      aria-label="Journey support"
      className={cn(
        'min-w-0 space-y-5',
        className,
      )}
    >
      {/* ------------------------------------------------------------------- */}
      {/* Section Heading                                                     */}
      {/* ------------------------------------------------------------------- */}

      <header>
        <h2 className="text-lg font-semibold tracking-tight text-[var(--foreground)]">
          Journey support
        </h2>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          Review and communicate through Support Cases associated with this
          Journey.
        </p>
      </header>

      {/* ------------------------------------------------------------------- */}
      {/* Empty State                                                         */}
      {/* ------------------------------------------------------------------- */}

      {supportCases.length === 0 && (
        <div className="rounded-[var(--radius-xl)] border border-dashed border-[var(--border)] bg-[var(--surface)] p-5">
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            No Support Cases
          </h3>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            There are currently no Support Cases associated with this Journey.
          </p>
        </div>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* Support Case Workspaces                                             */}
      {/* ------------------------------------------------------------------- */}

      {supportCases.map((supportCase) => (
        <article
          key={supportCase.publicId}
          className={cn(
            'min-w-0 space-y-4',
            'rounded-[var(--radius-xl)]',
            'border border-[var(--border)]',
            'bg-[var(--surface)]',
            'p-4 sm:p-5',
          )}
        >
          <JourneySupportCaseWorkspace
            supportCasePublicId={supportCase.publicId}
            currentMemberPublicId={currentMemberPublicId}
          />
        </article>
      ))}
    </section>
  );
}

export default JourneySupportSection;
