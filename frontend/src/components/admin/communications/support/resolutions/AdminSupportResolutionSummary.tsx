
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Resolution Summary
 * -----------------------------------------------------------------------------
 *
 * Displays the resolution record associated with a support case.
 *
 * Responsibilities:
 *
 * - Display the resolution summary.
 * - Display the resolution type without assuming enum values.
 * - Display the resolving staff member.
 * - Display the resolution timestamp.
 * - Present a clear empty state when no resolution exists.
 *
 * The parent component owns:
 * - Resolution permissions.
 * - Resolution creation and updates.
 * - Resolution API operations.
 *
 * -----------------------------------------------------------------------------
 */

import {
  CalendarCheck,
  FileCheck,
  UserRound,
} from 'lucide-react';

import {
  Badge,
  Card,
} from '@/components/ui';

import type {
  AdminSupportResolution,
} from '@/features/admin/communications/support';

import {
  formatAdminSupportDateTime,
} from '@/features/admin/communications/support/utils';

// =============================================================================
// Types
// =============================================================================

export interface AdminSupportResolutionSummaryProps {
  /** Recorded support case resolution. */
  resolution?: AdminSupportResolution | null;

  /** Additional CSS classes. */
  className?: string;
}

// =============================================================================
// Helpers
// =============================================================================

function formatResolutionType(type: string): string {
  return type
    .toLowerCase()
    .split('_')
    .map(
      (word) => word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join(' ');
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportResolutionSummary({
  resolution,
  className,
}: AdminSupportResolutionSummaryProps) {
  // ---------------------------------------------------------------------------
  // Empty State
  // ---------------------------------------------------------------------------

  if (!resolution) {
    return (
      <Card
        padding="md"
        className={className}
      >
        <div className="flex items-center gap-3">
          <FileCheck
            size={20}
            className="text-[var(--foreground-muted)]"
            aria-hidden="true"
          />

          <div>
            <p className="text-sm font-medium text-[var(--foreground)]">
              No resolution recorded
            </p>

            <p className="text-xs text-[var(--foreground-muted)]">
              A resolution will appear here once the case has been resolved.
            </p>
          </div>
        </div>
      </Card>
    );
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <Card
      padding="md"
      className={className}
    >
      <article className="space-y-4">
        {/* ----------------------------------------------------------------- */}
        {/* Resolution Header                                                 */}
        {/* ----------------------------------------------------------------- */}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <FileCheck
              size={19}
              className="text-[var(--success)]"
              aria-hidden="true"
            />

            <h3 className="text-sm font-semibold text-[var(--foreground)]">
              Case resolution
            </h3>
          </div>

          <Badge
            variant="success"
            size="sm"
          >
            {formatResolutionType(resolution.type)}
          </Badge>
        </div>

        {/* ----------------------------------------------------------------- */}
        {/* Resolution Summary                                                */}
        {/* ----------------------------------------------------------------- */}

        <div>
          <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-[var(--foreground)]">
            {resolution.summary}
          </p>
        </div>

        {/* ----------------------------------------------------------------- */}
        {/* Resolution Metadata                                                */}
        {/* ----------------------------------------------------------------- */}

        <div className="grid gap-3 border-t border-[var(--border)] pt-4 sm:grid-cols-2">
          <div className="flex items-start gap-2">
            <UserRound
              size={16}
              className="mt-0.5 shrink-0 text-[var(--foreground-muted)]"
              aria-hidden="true"
            />

            <div className="min-w-0">
              <p className="text-xs text-[var(--foreground-muted)]">
                Resolved by
              </p>

              <p className="break-all text-sm font-medium text-[var(--foreground)]">
                {resolution.resolvedByPublicId}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <CalendarCheck
              size={16}
              className="mt-0.5 shrink-0 text-[var(--foreground-muted)]"
              aria-hidden="true"
            />

            <div className="min-w-0">
              <p className="text-xs text-[var(--foreground-muted)]">
                Resolution date
              </p>

              <time
                dateTime={resolution.resolvedAt.toISOString()}
                className="text-sm font-medium text-[var(--foreground)]"
              >
                {formatAdminSupportDateTime(resolution.resolvedAt)}
              </time>
            </div>
          </div>
        </div>
      </article>
    </Card>
  );
}
