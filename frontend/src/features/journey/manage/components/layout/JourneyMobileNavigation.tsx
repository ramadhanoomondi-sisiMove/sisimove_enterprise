
/**
 * -----------------------------------------------------------------------------
 * sisiMove — Journey Mobile Navigation
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Render Journey section navigation on compact screens.
 * - Indicate the currently active section.
 * - Support optional icons.
 * - Keep navigation state controlled by the parent.
 *
 * Architecture:
 * - Presentation-only component.
 * - Reuses JourneyTabNavigationItem.
 * - Uses standard anchor elements.
 * - Reuses the shared class-name utility.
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
        'w-full overflow-x-auto',
        className,
      )}
    >
      <div className="flex min-w-max items-center gap-2">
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
                'inline-flex min-h-10 items-center gap-2 rounded-lg px-3 py-2',
                'text-sm font-medium transition-colors',
                'focus-visible:outline-none focus-visible:ring-2',
                'focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2',
                isActive
                  ? 'bg-[var(--brand-soft)] text-[var(--brand)]'
                  : 'bg-[var(--background-subtle)] text-[var(--foreground-secondary)] hover:bg-[var(--background-muted)] hover:text-[var(--foreground)]',
                item.disabled &&
                  'pointer-events-none cursor-not-allowed opacity-50',
              )}
            >
              {item.icon && (
                <span
                  aria-hidden="true"
                  className="shrink-0"
                >
                  {item.icon}
                </span>
              )}

              <span>{item.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
