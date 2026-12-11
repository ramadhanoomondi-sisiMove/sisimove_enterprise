
'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

import { ADMIN_ROUTES } from '@/foundation/routing/admin-routes';

import {
  NotificationControlCenterHeader,
  NotificationPageContainer,
  NotificationTabNavigation,
} from '@/components/admin/communications/notifications/layout';

// -----------------------------------------------------------------------------
// Navigation Configuration
// -----------------------------------------------------------------------------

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
    id: ADMIN_ROUTES.NOTIFICATION_PREFERENCES,
    label: 'Preferences',
    href: ADMIN_ROUTES.NOTIFICATION_PREFERENCES,
  },
] as const;

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

interface AdminNotificationsLayoutProps {
  readonly children: ReactNode;
}

// -----------------------------------------------------------------------------
// Route Matching
// -----------------------------------------------------------------------------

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

// -----------------------------------------------------------------------------
// Active Navigation
// -----------------------------------------------------------------------------

function resolveActiveNotificationTab(
  pathname: string,
): string {
  if (matchesRoute(pathname, ADMIN_ROUTES.NOTIFICATIONS)) {
    return ADMIN_ROUTES.NOTIFICATIONS;
  }

  if (
    matchesRoute(
      pathname,
      ADMIN_ROUTES.NOTIFICATION_PREFERENCES,
    )
  ) {
    return ADMIN_ROUTES.NOTIFICATION_PREFERENCES;
  }

  return ADMIN_ROUTES.NOTIFICATIONS_HOME;
}

// -----------------------------------------------------------------------------
// Layout
// -----------------------------------------------------------------------------

export default function AdminNotificationsLayout({
  children,
}: AdminNotificationsLayoutProps) {
  const pathname = usePathname();

  const activeTabId =
    resolveActiveNotificationTab(pathname);

  return (
    <NotificationPageContainer>
      <div className="space-y-8">
        <NotificationControlCenterHeader
          eyebrow="Communications"
          title="Notifications Control Center"
          description="Centralized notification monitoring, delivery management and preference administration."
        />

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

        {children}
      </div>
    </NotificationPageContainer>
  );
}
