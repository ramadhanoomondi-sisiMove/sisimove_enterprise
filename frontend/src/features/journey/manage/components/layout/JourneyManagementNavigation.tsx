
'use client';

/**
 * -----------------------------------------------------------------------------
 * sisiMove — Journey Management Navigation
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Render responsive Journey Management navigation.
 * - Detect the active Journey section from the current pathname.
 * - Highlight the active navigation item.
 * - Support nested routes, including individual booking details.
 * - Render desktop and mobile navigation consistently.
 *
 * Architecture:
 * - Client-side navigation composition component.
 * - Uses Next.js pathname navigation state.
 * - Delegates presentation to existing navigation components.
 * - Parent owns navigation item configuration.
 * - Does not perform data retrieval or authorization.
 *
 * -----------------------------------------------------------------------------
 */

import { usePathname } from 'next/navigation';

import {
  JourneyMobileNavigation,
  JourneyTabNavigation,
} from './';

import type {
  JourneyTabNavigationItem,
} from './JourneyTabNavigation';

// =============================================================================
// Types
// =============================================================================

export interface JourneyManagementNavigationProps {
  /**
   * Journey Management navigation items.
   */
  readonly items: readonly JourneyTabNavigationItem[];

  /**
   * Accessible label for the navigation landmark.
   */
  readonly ariaLabel?: string;

  /**
   * Optional additional CSS classes.
   */
  readonly className?: string;
}

// =============================================================================
// Helpers
// =============================================================================

/**
 * Normalize a pathname to ensure consistent route comparisons.
 */
function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') {
    return '/';
  }

  return pathname.replace(/\/+$/, '');
}

/**
 * Resolve the active navigation item.
 *
 * Exact route matching is preferred. Nested routes are matched against
 * their nearest configured parent route.
 */
function resolveActiveNavigationId(
  pathname: string,
  items: readonly JourneyTabNavigationItem[],
): string {
  const currentPath = normalizePathname(pathname);

  const matchingItems = items
    .filter((item) => {
      if (item.disabled) {
        return false;
      }

      const itemPath = normalizePathname(item.href);

      return (
        currentPath === itemPath ||
        currentPath.startsWith(`${itemPath}/`)
      );
    })
    .sort((first, second) => {
      return (
        normalizePathname(second.href).length -
        normalizePathname(first.href).length
      );
    });

  return matchingItems[0]?.id ?? items[0]?.id ?? '';
}

// =============================================================================
// Component
// =============================================================================

export function JourneyManagementNavigation({
  items,
  ariaLabel = 'Journey management sections',
  className,
}: JourneyManagementNavigationProps) {
  const pathname = usePathname();

  const activeId = resolveActiveNavigationId(
    pathname,
    items,
  );

  if (items.length === 0) {
    return null;
  }

  return (
    <div
      className={className}
      data-active-section={activeId}
    >
      {/* ------------------------------------------------------------------- */}
      {/* Desktop navigation                                                  */}
      {/* ------------------------------------------------------------------- */}

      <div className="hidden md:block">
        <JourneyTabNavigation
          items={items}
          activeId={activeId}
          ariaLabel={ariaLabel}
        />
      </div>

      {/* ------------------------------------------------------------------- */}
      {/* Mobile navigation                                                   */}
      {/* ------------------------------------------------------------------- */}

      <div className="md:hidden">
        <JourneyMobileNavigation
          items={items}
          activeId={activeId}
          ariaLabel={ariaLabel}
        />
      </div>
    </div>
  );
}
