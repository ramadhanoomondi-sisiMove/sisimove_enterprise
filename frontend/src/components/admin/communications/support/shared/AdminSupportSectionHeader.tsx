
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Section Header
 * -----------------------------------------------------------------------------
 *
 * Provides a reusable section heading for Support components.
 *
 * Responsibilities:
 *
 * - Display section titles consistently.
 * - Support optional descriptive text.
 * - Support optional leading visual content.
 * - Support optional trailing actions or controls.
 * - Maintain consistent section spacing and alignment.
 *
 * Design principles:
 *
 * - Presentational component.
 * - No API calls or data fetching.
 * - No internal state.
 * - Accepts ReactNode content for flexible composition.
 * - Remains reusable across Support sections.
 *
 * -------------------------------------------------------------------------- */

import type { ReactNode } from 'react';

// =============================================================================
// Component Props
// =============================================================================

export interface AdminSupportSectionHeaderProps {
  /**
   * Section heading.
   */
  title: string;

  /**
   * Optional supporting description.
   */
  description?: string;

  /**
   * Optional visual content displayed before the title.
   */
  leadingContent?: ReactNode;

  /**
   * Optional actions or controls displayed opposite the heading.
   */
  actions?: ReactNode;

  /**
   * Optional additional CSS classes.
   */
  className?: string;

  /**
   * Heading level.
   *
   * Defaults to h2.
   */
  headingLevel?: 2 | 3 | 4;
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportSectionHeader({
  title,
  description,
  leadingContent,
  actions,
  className,
  headingLevel = 2,
}: AdminSupportSectionHeaderProps) {
  const HeadingTag = `h${headingLevel}` as const;

  return (
    <div
      className={[
        'flex',
        'flex-col',
        'gap-3',
        'sm:flex-row',
        'sm:items-start',
        'sm:justify-between',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* ------------------------------------------------------------------ */}
      {/* Section Heading                                                    */}
      {/* ------------------------------------------------------------------ */}

      <div className="flex min-w-0 items-start gap-3">
        {/* Leading Content */}

        {leadingContent && (
          <div className="mt-0.5 flex shrink-0 items-center justify-center">
            {leadingContent}
          </div>
        )}

        {/* Title and Description */}

        <div className="min-w-0">
          <HeadingTag className="text-base font-semibold leading-6 text-[var(--foreground)]">
            {title}
          </HeadingTag>

          {description && (
            <p className="mt-1 max-w-2xl text-sm leading-6 text-[var(--foreground-muted)]">
              {description}
            </p>
          )}
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Section Actions                                                    */}
      {/* ------------------------------------------------------------------ */}

      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
          {actions}
        </div>
      )}
    </div>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminSupportSectionHeader;
