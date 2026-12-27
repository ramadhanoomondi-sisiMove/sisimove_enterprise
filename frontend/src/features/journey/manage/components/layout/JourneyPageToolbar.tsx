
/**
 * -----------------------------------------------------------------------------
 * sisiMove — Journey Page Toolbar
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Organize page-level search and filter controls.
 * - Provide a leading content slot.
 * - Provide a trailing actions slot.
 * - Maintain responsive toolbar alignment.
 *
 * Architecture:
 * - Presentation-only component.
 * - Does not own search or filter state.
 * - Does not introduce feature-specific dependencies.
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

export interface JourneyPageToolbarProps
  extends HTMLAttributes<HTMLDivElement> {
  /**
   * Optional content displayed before the main toolbar controls.
   *
   * Common uses include result counts or contextual information.
   */
  readonly leading?: ReactNode;

  /**
   * Search and filter controls.
   */
  readonly controls?: ReactNode;

  /**
   * Optional actions displayed at the end of the toolbar.
   */
  readonly actions?: ReactNode;
}

// =============================================================================
// Component
// =============================================================================

export function JourneyPageToolbar({
  leading,
  controls,
  actions,
  className,
  ...props
}: JourneyPageToolbarProps) {
  return (
    <div
      {...props}
      className={cn(
        'flex flex-col gap-3',
        'lg:flex-row lg:items-center lg:justify-between',
        className,
      )}
    >
      {leading && (
        <div className="min-w-0 text-sm text-[var(--foreground-secondary)]">
          {leading}
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:justify-end">
        {controls && (
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
            {controls}
          </div>
        )}

        {actions && (
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}
