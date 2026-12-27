
/**
 * -----------------------------------------------------------------------------
 * sisiMove — Journey Detail Header
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Display the individual Journey heading.
 * - Provide optional supporting information.
 * - Provide slots for Journey status and metadata.
 * - Provide optional Journey-level actions.
 * - Maintain responsive alignment.
 *
 * Architecture:
 * - Presentation-only component.
 * - Does not fetch Journey data.
 * - Does not derive lifecycle state or permissions.
 * - Reuses the shared class-name utility.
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

export interface JourneyDetailHeaderProps
  extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /**
   * Main Journey heading.
   */
  readonly title: string;

  /**
   * Optional supporting description.
   */
  readonly description?: string;

  /**
   * Optional Journey status indicator.
   *
   * The parent supplies the appropriate shared status component.
   */
  readonly status?: ReactNode;

  /**
   * Optional Journey metadata.
   *
   * Examples include public ID, route summary, or schedule information.
   */
  readonly metadata?: ReactNode;

  /**
   * Optional Journey-level actions.
   *
   * The parent controls action visibility and permissions.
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

export function JourneyDetailHeader({
  title,
  description,
  status,
  metadata,
  actions,
  eyebrow,
  className,
  ...props
}: JourneyDetailHeaderProps) {
  return (
    <header
      {...props}
      className={cn(
        'flex flex-col gap-5',
        className,
      )}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-2">
          {eyebrow && (
            <div className="text-sm text-[var(--foreground-muted)]">
              {eyebrow}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <h1 className="min-w-0 text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
              {title}
            </h1>

            {status && (
              <div className="shrink-0">
                {status}
              </div>
            )}
          </div>

          {description && (
            <p className="max-w-3xl text-sm leading-6 text-[var(--foreground-secondary)]">
              {description}
            </p>
          )}
        </div>

        {actions && (
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {actions}
          </div>
        )}
      </div>

      {metadata && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--foreground-secondary)]">
          {metadata}
        </div>
      )}
    </header>
  );
}
