
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Notifications Control Center Layout
// -----------------------------------------------------------------------------
//
// Responsibilities:
//
// - Provide the shared notification control center layout.
// - Display the notification control center header.
// - Provide navigation between notification resource sections.
// - Resolve the active navigation tab from the current route.
// - Preserve the layout across notification resource pages.
//
// -----------------------------------------------------------------------------

import type {
  ReactNode,
} from 'react';

import {
  usePathname,
} from 'next/navigation';

import {
  ADMIN_ROUTES,
} from '@/foundation/routing/admin-routes';

import {
  NotificationControlCenterHeader,
  NotificationPageContainer,
  NotificationTabNavigation,
} from '@/components/admin/communications/notifications/layout';

// =============================================================================
// Navigation Configuration
// =============================================================================

const NOTIFICATION_TABS = [
  {
    id: ADMIN_ROUTES.NOTIFICATIONS_HOME,
    label: 'Overview',
    href: ADMIN_ROUTES.NOTIFICATIONS_HOME,
  },
  {
    id: ADMIN_ROUTES.NOTIFICATIONS,
    label: 'Notifications',
    href: ADMIN_ROUTES.NOTIFICATIONS,
  },
  {
    id: ADMIN_ROUTES.NOTIFICATION_DELIVERIES,
    label: 'Deliveries',
    href: ADMIN_ROUTES.NOTIFICATION_DELIVERIES,
  },
  {
    id: ADMIN_ROUTES.NOTIFICATION_PREFERENCES,
    label: 'Preferences',
    href: ADMIN_ROUTES.NOTIFICATION_PREFERENCES,
  },
] as const;

// =============================================================================
// Types
// =============================================================================

interface AdminNotificationsLayoutProps {
  readonly children: ReactNode;
}

// =============================================================================
// Route Matching
// =============================================================================

function normalizePath(path: string): string {
  return path.length > 1
    ? path.replace(/\/+$/, '')
    : path;
}

function matchesRoute(
  pathname: string,
  route: string,
): boolean {
  const normalizedPathname = normalizePath(pathname);
  const normalizedRoute = normalizePath(route);

  return (
    normalizedPathname === normalizedRoute ||
    normalizedPathname.startsWith(`${normalizedRoute}/`)
  );
}

// =============================================================================
// Active Navigation
// =============================================================================

function resolveActiveNotificationTab(
  pathname: string,
): string {
  // ---------------------------------------------------------------------------
  // Notifications
  // ---------------------------------------------------------------------------

  if (
    matchesRoute(
      pathname,
      ADMIN_ROUTES.NOTIFICATIONS,
    )
  ) {
    return ADMIN_ROUTES.NOTIFICATIONS;
  }

  // ---------------------------------------------------------------------------
  // Deliveries
  // ---------------------------------------------------------------------------

  if (
    matchesRoute(
      pathname,
      ADMIN_ROUTES.NOTIFICATION_DELIVERIES,
    )
  ) {
    return ADMIN_ROUTES.NOTIFICATION_DELIVERIES;
  }

  // ---------------------------------------------------------------------------
  // Preferences
  // ---------------------------------------------------------------------------

  if (
    matchesRoute(
      pathname,
      ADMIN_ROUTES.NOTIFICATION_PREFERENCES,
    )
  ) {
    return ADMIN_ROUTES.NOTIFICATION_PREFERENCES;
  }

  // ---------------------------------------------------------------------------
  // Overview
  // ---------------------------------------------------------------------------

  return ADMIN_ROUTES.NOTIFICATIONS_HOME;
}

// =============================================================================
// Layout
// =============================================================================

export default function AdminNotificationsLayout({
  children,
}: AdminNotificationsLayoutProps) {
  const pathname = usePathname();

  const activeTabId =
    resolveActiveNotificationTab(pathname);

  return (
    <NotificationPageContainer>
      <div className="space-y-8">

        {/* ----------------------------------------------------------------- */}
        {/* Control Center Header                                             */}
        {/* ----------------------------------------------------------------- */}

        <NotificationControlCenterHeader
          eyebrow="Communications"
          title="Notifications Control Center"
          description="Centralized notification monitoring, delivery management and preference administration."
        />

        {/* ----------------------------------------------------------------- */}
        {/* Section Navigation                                               */}
        {/* ----------------------------------------------------------------- */}

        <div
          className={[
            'sticky top-[var(--admin-header-height,3.25rem)]',
            'z-30 bg-[var(--background)]',
          ].join(' ')}
        >
          <NotificationTabNavigation
            items={[...NOTIFICATION_TABS]}
            activeTabId={activeTabId}
            ariaLabel="Notification sections"
          />
        </div>

        {/* ----------------------------------------------------------------- */}
        {/* Active Route Content                                             */}
        {/* ----------------------------------------------------------------- */}

        {children}

      </div>
    </NotificationPageContainer>
  );
}
