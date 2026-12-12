
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Evidence Item
 * -----------------------------------------------------------------------------
 *
 * Displays an individual evidence record associated with a support case.
 *
 * Responsibilities:
 *
 * - Display the evidence submitter.
 * - Display the associated asset identifier.
 * - Display the evidence description.
 * - Display the submission timestamp.
 * - Support optional parent-provided actions.
 *
 * The parent component owns:
 * - Evidence permissions.
 * - Asset retrieval and preview.
 * - Download workflows.
 * - Evidence deletion.
 *
 * -----------------------------------------------------------------------------
 */

import type { ReactNode } from 'react';

import {
  FileText,
  Paperclip,
  UserRound,
} from 'lucide-react';

import { Card } from '@/components/ui';

import type { AdminSupportEvidence } from '@/features/admin/communications/support';

import {
  formatAdminSupportDateTime,
} from '@/features/admin/communications/support/utils';

// =============================================================================
// Types
// =============================================================================

export interface AdminSupportEvidenceItemProps {
  /** Evidence record to display. */
  evidence: AdminSupportEvidence;

  /** Optional actions supplied by the parent component. */
  actions?: ReactNode;

  /** Additional CSS classes. */
  className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportEvidenceItem({
  evidence,
  actions,
  className,
}: AdminSupportEvidenceItemProps) {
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
        {/* Evidence Header                                                   */}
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
              <p className="text-sm font-medium text-[var(--foreground)]">
                Submitted by
              </p>

              <p className="truncate text-xs text-[var(--foreground-muted)]">
                {evidence.submittedByPublicId}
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
        {/* Evidence Description                                              */}
        {/* ----------------------------------------------------------------- */}

        {evidence.description && (
          <div className="flex items-start gap-2">
            <FileText
              size={16}
              className="mt-0.5 shrink-0 text-[var(--foreground-muted)]"
              aria-hidden="true"
            />

            <p className="whitespace-pre-wrap break-words text-sm text-[var(--foreground)]">
              {evidence.description}
            </p>
          </div>
        )}

        {/* ----------------------------------------------------------------- */}
        {/* Asset Reference                                                   */}
        {/* ----------------------------------------------------------------- */}

        <div className="flex items-start gap-2 rounded-md bg-[var(--background-muted)] p-3">
          <Paperclip
            size={16}
            className="mt-0.5 shrink-0 text-[var(--foreground-muted)]"
            aria-hidden="true"
          />

          <div className="min-w-0">
            <p className="text-xs font-medium text-[var(--foreground-secondary)]">
              Asset reference
            </p>

            <p className="break-all text-sm text-[var(--foreground)]">
              {evidence.assetId}
            </p>
          </div>
        </div>

        {/* ----------------------------------------------------------------- */}
        {/* Evidence Metadata                                                 */}
        {/* ----------------------------------------------------------------- */}

        <div className="border-t border-[var(--border)] pt-3">
          <time
            dateTime={evidence.createdAt.toISOString()}
            className="text-xs text-[var(--foreground-muted)]"
          >
            Submitted {formatAdminSupportDateTime(evidence.createdAt)}
          </time>
        </div>
      </article>
    </Card>
  );
}
