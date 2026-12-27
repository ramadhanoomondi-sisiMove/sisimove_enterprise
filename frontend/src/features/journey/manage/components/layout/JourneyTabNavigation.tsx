
/**
 * -----------------------------------------------------------------------------
 * sisiMove — Journey Tab Navigation
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Render navigation links for Journey page sections.
 * - Indicate the currently active section.
 * - Support optional leading icons or labels.
 * - Provide accessible navigation semantics.
 *
 * Architecture:
 * - Presentation-only component.
 * - Parent owns active state and navigation.
 * - Uses standard anchor elements.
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
        'w-full overflow-x-auto',
        className,
      )}
    >
      <div
        className={cn(
          'flex min-w-max items-center gap-1',
          'border-b border-[var(--border)]',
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
                'inline-flex min-h-11 items-center gap-2',
                'border-b-2 px-3 py-2',
                'text-sm font-medium transition-colors',
                'focus-visible:outline-none focus-visible:ring-2',
                'focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2',
                isActive
                  ? 'border-[var(--brand)] text-[var(--brand)]'
                  : 'border-transparent text-[var(--foreground-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--foreground)]',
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
