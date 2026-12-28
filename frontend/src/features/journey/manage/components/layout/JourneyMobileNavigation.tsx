
/**
 * -----------------------------------------------------------------------------
 * sisiMove — Journey Mobile Navigation
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Render Journey section navigation on compact screens.
 * - Clearly indicate the currently active section.
 * - Support optional icons.
 * - Provide horizontally scrollable navigation.
 * - Maintain consistent sisiMove brand styling.
 *
 * Architecture:
 * - Presentation-only component.
 * - Reuses JourneyTabNavigationItem.
 * - Parent owns active state and navigation.
 * - Uses standard anchor elements.
 * - Reuses the shared class-name utility and design tokens.
 *
 * -----------------------------------------------------------------------------
 */

import type {
  HTMLAttributes,
} from 'react';

import { cn } from '@/foundation/utils/cn';

import type {
  JourneyTabNavigationItem,
} from './JourneyTabNavigation';

// =============================================================================
// Types
// =============================================================================

export interface JourneyMobileNavigationProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /**
   * Journey section navigation items.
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

export function JourneyMobileNavigation({
  items,
  activeId,
  ariaLabel = 'Journey mobile navigation',
  className,
  ...props
}: JourneyMobileNavigationProps) {
  return (
    <nav
      {...props}
      aria-label={ariaLabel}
      className={cn(
        'w-full min-w-0',
        className,
      )}
    >
      <div
        className={cn(
          'flex min-w-0 items-center gap-2',
          'overflow-x-auto overscroll-x-contain',
          'rounded-xl border border-[var(--border)]',
          'bg-[var(--surface)] p-2 shadow-sm',
          'scroll-smooth',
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
                'inline-flex min-h-10 shrink-0',
                'items-center justify-center gap-2',
                'rounded-lg px-3.5 py-2',
                'text-sm font-medium',
                'transition-all duration-200 ease-out',
                'focus-visible:outline-none',
                'focus-visible:ring-2',
                'focus-visible:ring-[var(--brand)]',
                'focus-visible:ring-offset-2',

                isActive
                  ? cn(
                      'bg-[var(--brand)]',
                      'text-[var(--brand-foreground)]',
                      'shadow-sm',
                    )
                  : cn(
                      'bg-[var(--background-subtle)]',
                      'text-[var(--foreground-secondary)]',
                      'hover:bg-[var(--brand-soft)]',
                      'hover:text-[var(--brand)]',
                    ),

                item.disabled &&
                  'pointer-events-none cursor-not-allowed opacity-50',
              )}
            >
              {item.icon && (
                <span
                  aria-hidden="true"
                  className="flex shrink-0 items-center justify-center"
                >
                  {item.icon}
                </span>
              )}

              <span className="whitespace-nowrap">
                {item.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
