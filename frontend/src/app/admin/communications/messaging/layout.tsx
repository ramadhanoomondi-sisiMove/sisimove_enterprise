
// src/app/admin/communications/messaging/layout.tsx

'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

import { ADMIN_ROUTES } from '@/foundation/routing/admin-routes';

import {
  MessagingPageContainer,
  MessagingTabNavigation,
} from '@/components/admin/communications/messaging/layout';

// -----------------------------------------------------------------------------
// Navigation Configuration
// -----------------------------------------------------------------------------

/**
 * Canonical messaging navigation.
 *
 * Route definitions are owned exclusively by ADMIN_ROUTES.
 * This configuration only defines their presentation.
 */
const MESSAGING_TABS = [
  {
    label: 'Overview',
    href: ADMIN_ROUTES.MESSAGING_HOME,
  },
  {
    label: 'Conversations',
    href: ADMIN_ROUTES.MESSAGING_CONVERSATIONS,
  },
  {
    label: 'Messages',
    href: ADMIN_ROUTES.MESSAGING_MESSAGES,
  },
] as const;

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

interface AdminMessagingLayoutProps {
  readonly children: ReactNode;
}

// -----------------------------------------------------------------------------
// Route Matching
// -----------------------------------------------------------------------------

/**
 * Determines whether the current pathname belongs to a route.
 *
 * Supports:
 * - Exact route matches.
 * - Nested detail routes.
 * - Trailing slash normalization.
 *
 * Segment-aware matching prevents unrelated routes from being
 * incorrectly classified as belonging to a navigation section.
 */
function matchesRoute(
  pathname: string,
  route: string,
): boolean {
  const normalizedPathname =
    pathname.length > 1
      ? pathname.replace(/\/+$/, '')
      : pathname;

  const normalizedRoute =
    route.length > 1
      ? route.replace(/\/+$/, '')
      : route;

  return (
    normalizedPathname === normalizedRoute ||
    normalizedPathname.startsWith(`${normalizedRoute}/`)
  );
}

/**
 * Resolves the active messaging navigation destination.
 *
 * Conversation and message detail pages remain associated with
 * their respective directory navigation items.
 */
function resolveActiveMessagingTab(
  pathname: string,
): string {
  if (
    matchesRoute(
      pathname,
      ADMIN_ROUTES.MESSAGING_CONVERSATIONS,
    )
  ) {
    return ADMIN_ROUTES.MESSAGING_CONVERSATIONS;
  }

  if (
    matchesRoute(
      pathname,
      ADMIN_ROUTES.MESSAGING_MESSAGES,
    )
  ) {
    return ADMIN_ROUTES.MESSAGING_MESSAGES;
  }

  return ADMIN_ROUTES.MESSAGING_HOME;
}

// -----------------------------------------------------------------------------
// Admin Messaging Layout
// -----------------------------------------------------------------------------

export default function AdminMessagingLayout({
  children,
}: AdminMessagingLayoutProps) {
  const pathname = usePathname();

  const activeHref = resolveActiveMessagingTab(pathname);

  return (
    <MessagingPageContainer>
      <div className="space-y-8">
        {/* Keep section navigation visible while browsing messaging pages. */}
        <div
          className={[
            'sticky top-[var(--admin-header-height,3.25rem)]',
            'z-30 bg-[var(--background)]',
          ].join(' ')}
        >
          <MessagingTabNavigation
            items={MESSAGING_TABS}
            activeHref={activeHref}
            ariaLabel="Messaging sections"
          />
        </div>

        {/* Individual messaging routes own their page content. */}
        {children}
      </div>
    </MessagingPageContainer>
  );
}
