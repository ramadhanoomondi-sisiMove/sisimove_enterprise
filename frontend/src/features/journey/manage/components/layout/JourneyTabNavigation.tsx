
/**
 * -----------------------------------------------------------------------------
 * sisiMove — Journey Tab Navigation
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Render navigation links for Journey page sections.
 * - Clearly indicate the currently active section.
 * - Support optional leading icons or labels.
 * - Provide accessible navigation semantics.
 * - Maintain consistent sisiMove brand styling.
 *
 * Architecture:
 * - Presentation-only component.
 * - Parent owns active state and navigation.
 * - Uses standard anchor elements.
 * - Reuses the shared class-name utility and design tokens.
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

export interface JourneyTabNavigationItem {
  /**
   * Stable identifier for the navigation item.
   */
  readonly id: string;

  /**
   * Visible navigation label.
   */
  readonly label: string;

  /**
   * Destination URL or page section.
   */
  readonly href: string;

  /**
   * Optional icon or supplementary content.
   */
  readonly icon?: ReactNode;

  /**
   * Optional disabled state.
   */
  readonly disabled?: boolean;
}

export interface JourneyTabNavigationProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /**
   * Navigation items.
   */
  readonly items: readonly JourneyTabNavigationItem[];

  /**
   * Identifier of the active navigation item.
   */
  readonly activeId: string;

  /**
   * Accessible label for the navigation landmark.
   */
  readonly ariaLabel?: string;
}

// =============================================================================
// Component
// =============================================================================

export function JourneyTabNavigation({
  items,
  activeId,
  ariaLabel = 'Journey sections',
  className,
  ...props
}: JourneyTabNavigationProps) {
  return (
    <nav
      {...props}
      aria-label={ariaLabel}
      className={cn(
        'w-full min-w-0',
        'rounded-xl border border-[var(--border)]',
        'bg-[var(--surface)] shadow-sm',
        className,
      )}
    >
      <div
        className={cn(
          'flex min-w-max items-center gap-1',
          'overflow-x-auto p-1.5',
        )}
      >
        {items.map((item) => {
          const isActive = item.id === activeId;

          return (
            <a
              key={item.id}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              aria-disabled={item.disabled || undefined}
              tabIndex={item.disabled ? -1 : undefined}
              onClick={
                item.disabled
                  ? (event) => event.preventDefault()
                  : undefined
              }
              className={cn(
                'group relative inline-flex min-h-10 shrink-0',
                'items-center justify-center gap-2',
                'rounded-lg px-4 py-2',
                'text-sm font-medium',
                'transition-all duration-200 ease-out',
                'focus-visible:outline-none',
                'focus-visible:ring-2',
                'focus-visible:ring-[var(--brand)]',
                'focus-visible:ring-offset-2',

                isActive
                  ? cn(
                      'bg-[var(--brand-soft)]',
                      'text-[var(--brand)]',
                      'shadow-sm',
                    )
                  : cn(
                      'text-[var(--foreground-secondary)]',
                      'hover:bg-[var(--background-subtle)]',
                      'hover:text-[var(--foreground)]',
                    ),

                item.disabled &&
                  'pointer-events-none cursor-not-allowed opacity-50',
              )}
            >
              {item.icon && (
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex shrink-0 items-center justify-center',
                    'transition-colors duration-200',
                    isActive
                      ? 'text-[var(--brand)]'
                      : 'text-[var(--foreground-muted)] group-hover:text-[var(--foreground)]',
                  )}
                >
                  {item.icon}
                </span>
              )}

              <span className="whitespace-nowrap">
                {item.label}
              </span>

              {isActive && (
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-3 -bottom-1.5',
                    'h-0.5 rounded-full',
                    'bg-[var(--brand)]',
                  )}
                />
              )}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
