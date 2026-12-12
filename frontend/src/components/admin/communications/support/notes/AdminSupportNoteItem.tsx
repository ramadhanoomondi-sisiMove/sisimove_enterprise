
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Note Item
 * -----------------------------------------------------------------------------
 *
 * Displays an individual internal note associated with a support case.
 *
 * Responsibilities:
 *
 * - Display the note author's public identifier.
 * - Display the note content.
 * - Display creation and update timestamps.
 * - Indicate when a note has been updated.
 * - Support optional parent-provided actions.
 *
 * The parent component owns:
 * - Note permissions.
 * - Note editing and deletion workflows.
 * - API mutations.
 *
 * -----------------------------------------------------------------------------
 */

import type { ReactNode } from 'react';

import { FileText, Pencil, UserRound } from 'lucide-react';

import { Card } from '@/components/ui';

import type { AdminSupportNote } from '@/features/admin/communications/support';

import {
  formatAdminSupportDateTime,
} from '@/features/admin/communications/support/utils';

// =============================================================================
// Types
// =============================================================================

export interface AdminSupportNoteItemProps {
  /** Note to display. */
  note: AdminSupportNote;

  /** Optional actions supplied by the parent component. */
  actions?: ReactNode;

  /** Additional CSS classes. */
  className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportNoteItem({
  note,
  actions,
  className,
}: AdminSupportNoteItemProps) {
  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <Card
      padding="md"
      className={className}
    >
      <article className="space-y-3">
        {/* ----------------------------------------------------------------- */}
        {/* Note Header                                                       */}
        {/* ----------------------------------------------------------------- */}

        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <div
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--background-muted)]"
              aria-hidden="true"
            >
              <UserRound
                size={17}
                className="text-[var(--foreground-secondary)]"
              />
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-[var(--foreground)]">
                Support staff
              </p>

              <p className="truncate text-xs text-[var(--foreground-muted)]">
                {note.authorPublicId}
              </p>
            </div>
          </div>

          {actions && (
            <div className="shrink-0">
              {actions}
            </div>
          )}
        </div>

        {/* ----------------------------------------------------------------- */}
        {/* Note Content                                                      */}
        {/* ----------------------------------------------------------------- */}

        <div className="flex items-start gap-2">
          <FileText
            size={16}
            className="mt-0.5 shrink-0 text-[var(--foreground-muted)]"
            aria-hidden="true"
          />

          <p className="whitespace-pre-wrap break-words text-sm text-[var(--foreground)]">
            {note.content}
          </p>
        </div>

        {/* ----------------------------------------------------------------- */}
        {/* Note Metadata                                                     */}
        {/* ----------------------------------------------------------------- */}

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[var(--border)] pt-3">
          <time
            dateTime={note.createdAt.toISOString()}
            className="text-xs text-[var(--foreground-muted)]"
          >
            Created {formatAdminSupportDateTime(note.createdAt)}
          </time>

          {note.updatedAt.getTime() !== note.createdAt.getTime() && (
            <span className="inline-flex items-center gap-1 text-xs text-[var(--foreground-muted)]">
              <Pencil size={12} aria-hidden="true" />
              Updated {formatAdminSupportDateTime(note.updatedAt)}
            </span>
          )}
        </div>
      </article>
    </Card>
  );
}
