
/**
 * -----------------------------------------------------------------------------
 * sisiMove — Journey Management Header
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Display the Journey Management page heading.
 * - Provide optional supporting description.
 * - Provide a slot for page-level actions.
 * - Maintain responsive header alignment.
 *
 * Architecture:
 * - Layout composition only.
 * - Uses semantic HTML.
 * - Reuses the existing class-name utility.
 * - Does not introduce additional dependencies.
 *
 * -----------------------------------------------------------------------------
 */

import type {
  HTMLAttributes,
  ReactNode,
} from 'react';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface JourneyManagementHeaderProps
  extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /**
   * Main page heading.
   */
  readonly title: string;

  /**
   * Optional supporting description.
   */
  readonly description?: string;

  /**
   * Optional page-level actions.
   */
  readonly actions?: ReactNode;

  /**
   * Optional content displayed above the title.
   */
  readonly eyebrow?: ReactNode;
}

// =============================================================================
// Component
// =============================================================================

export function JourneyManagementHeader({
  title,
  description,
  actions,
  eyebrow,
  className,
  ...props
}: JourneyManagementHeaderProps) {
  return (
    <header
      {...props}
      className={cn(
        'flex flex-col gap-4',
        'sm:flex-row sm:items-start sm:justify-between',
        className,
      )}
    >
      <div className="min-w-0 space-y-1">
        {eyebrow && (
          <div className="text-sm text-[var(--foreground-muted)]">
            {eyebrow}
          </div>
        )}

        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          {title}
        </h1>

        {description && (
          <p className="max-w-2xl text-sm leading-6 text-[var(--foreground-secondary)]">
            {description}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </header>
  );
}
