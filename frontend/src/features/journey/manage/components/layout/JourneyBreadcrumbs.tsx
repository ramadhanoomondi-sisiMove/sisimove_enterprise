
/**
 * -----------------------------------------------------------------------------
 * sisiMove — Journey Breadcrumbs
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Display the current page's position in the navigation hierarchy.
 * - Provide links to parent pages.
 * - Identify the current page accessibly.
 *
 * Architecture:
 * - Presentation-only component.
 * - Parent supplies breadcrumb data.
 * - Uses standard anchor elements.
 * - Reuses the shared class-name utility.
 *
 * -----------------------------------------------------------------------------
 */

import type {
  HTMLAttributes,
} from 'react';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface JourneyBreadcrumbItem {
  /**
   * Visible breadcrumb label.
   */
  readonly label: string;

  /**
   * Destination URL.
   *
   * Omit for the current page.
   */
  readonly href?: string;
}

export interface JourneyBreadcrumbsProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /**
   * Breadcrumb items in hierarchical order.
   *
   * The final item represents the current page.
   */
  readonly items: readonly JourneyBreadcrumbItem[];

  /**
   * Accessible label for the navigation landmark.
   */
  readonly ariaLabel?: string;
}

// =============================================================================
// Component
// =============================================================================

export function JourneyBreadcrumbs({
  items,
  ariaLabel = 'Breadcrumb',
  className,
  ...props
}: JourneyBreadcrumbsProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <nav
      {...props}
      aria-label={ariaLabel}
      className={cn(
        'min-w-0',
        className,
      )}
    >
      <ol className="flex flex-wrap items-center gap-2 text-sm">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;

          return (
            <li
              key={`${item.label}-${index}`}
              className="flex min-w-0 items-center gap-2"
            >
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="select-none text-[var(--foreground-subtle)]"
                >
                  /
                </span>
              )}

              {isCurrent || !item.href ? (
                <span
                  aria-current={isCurrent ? 'page' : undefined}
                  className={cn(
                    'truncate',
                    isCurrent
                      ? 'font-medium text-[var(--foreground)]'
                      : 'text-[var(--foreground-muted)]',
                  )}
                >
                  {item.label}
                </span>
              ) : (
                <a
                  href={item.href}
                  className={cn(
                    'truncate text-[var(--foreground-secondary)]',
                    'transition-colors hover:text-[var(--foreground)]',
                    'focus-visible:rounded-sm focus-visible:outline-none',
                    'focus-visible:ring-2 focus-visible:ring-[var(--brand)]',
                  )}
                >
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
