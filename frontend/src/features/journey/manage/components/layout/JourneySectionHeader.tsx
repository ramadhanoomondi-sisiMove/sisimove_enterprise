
/**
 * -----------------------------------------------------------------------------
 * sisiMove — Journey Section Header
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Display a section heading and optional description.
 * - Provide an optional supplementary information slot.
 * - Provide an optional section actions slot.
 *
 * Architecture:
 * - Presentation-only component.
 * - Does not own section state or business logic.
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

export interface JourneySectionHeaderProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /**
   * Section heading.
   */
  readonly title: string;

  /**
   * Optional supporting description.
   */
  readonly description?: string;

  /**
   * Optional supplementary content.
   *
   * Examples include result counts or status indicators.
   */
  readonly supportingContent?: ReactNode;

  /**
   * Optional section-level actions.
   */
  readonly actions?: ReactNode;

  /**
   * Heading level for the section title.
   */
  readonly headingLevel?: 2 | 3 | 4;
}

// =============================================================================
// Component
// =============================================================================

export function JourneySectionHeader({
  title,
  description,
  supportingContent,
  actions,
  headingLevel = 2,
  className,
  ...props
}: JourneySectionHeaderProps) {
  const headingClassName = cn(
    'font-semibold tracking-tight text-[var(--foreground)]',
    headingLevel === 2 && 'text-lg',
    headingLevel === 3 && 'text-base',
    headingLevel === 4 && 'text-sm',
  );

  const heading = (() => {
    const content = (
      <>
        {title}
        {supportingContent && (
          <span className="ml-2 inline-flex align-middle">
            {supportingContent}
          </span>
        )}
      </>
    );

    switch (headingLevel) {
      case 2:
        return <h2 className={headingClassName}>{content}</h2>;
      case 3:
        return <h3 className={headingClassName}>{content}</h3>;
      case 4:
        return <h4 className={headingClassName}>{content}</h4>;
    }
  })();

  return (
    <div
      {...props}
      className={cn(
        'flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between',
        className,
      )}
    >
      <div className="min-w-0 space-y-1">
        {heading}

        {description && (
          <p className="text-sm leading-6 text-[var(--foreground-secondary)]">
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
  );
}
