
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Platform Ownership Layout
// -----------------------------------------------------------------------------
//
// Provides the shared layout for the Platform Ownership Control Center.
//
// Responsibilities:
// - Provide a consistent Platform Ownership page container.
// - Display the shared Platform Ownership heading.
// - Provide navigation between ownership resource sections.
// - Resolve the active navigation item from the current route.
// - Keep Change Requests active on individual request-detail routes.
// - Preserve the shared layout across nested ownership pages.
//
// Navigation is route-driven and uses canonical ADMIN_ROUTES constants.
//
// This layout does NOT:
// - Fetch ownership data.
// - Perform ownership mutations.
// - Establish or transfer platform ownership.
// - Enforce administrator permissions.
// - Replace page-level loading or error boundaries.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Dependencies
// =============================================================================

import type {
  ReactNode,
} from 'react';

import Link from 'next/link';

import {
  usePathname,
} from 'next/navigation';

import {
  ShieldCheck,
} from 'lucide-react';

// =============================================================================
// Routing
// =============================================================================

import {
  ADMIN_ROUTES,
} from '@/foundation/routing/admin-routes';

// =============================================================================
// Navigation Configuration
// =============================================================================

interface PlatformOwnershipNavigationItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
}

const PLATFORM_OWNERSHIP_TABS = [
  {
    id: ADMIN_ROUTES.PLATFORM_OWNERSHIP,
    label: 'Overview',
    href: ADMIN_ROUTES.PLATFORM_OWNERSHIP,
  },
  {
    id: ADMIN_ROUTES.PLATFORM_OWNERSHIP_CHANGE_REQUESTS,
    label: 'Change Requests',
    href: ADMIN_ROUTES.PLATFORM_OWNERSHIP_CHANGE_REQUESTS,
  },
  {
    id: ADMIN_ROUTES.PLATFORM_OWNERSHIP_AUDIT_EVENTS,
    label: 'Audit Events',
    href: ADMIN_ROUTES.PLATFORM_OWNERSHIP_AUDIT_EVENTS,
  },
] as const satisfies readonly PlatformOwnershipNavigationItem[];

// =============================================================================
// Types
// =============================================================================

interface AdminPlatformOwnershipLayoutProps {
  readonly children: ReactNode;
}

// =============================================================================
// Route Utilities
// =============================================================================

/**
 * Removes trailing slashes while preserving the root path.
 */
function normalizePath(path: string): string {
  if (path.length <= 1) {
    return path;
  }

  return path.replace(/\/+$/, '');
}

/**
 * Determines whether the current path belongs to a route.
 *
 * Supports nested routes without incorrectly matching
 * unrelated route prefixes.
 */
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

/**
 * Resolves the active Platform Ownership navigation item.
 *
 * Individual change-request detail pages belong to the
 * Change Requests section.
 *
 * The overview is the default for the ownership landing page.
 */
function resolveActivePlatformOwnershipTab(
  pathname: string,
): string {
  if (
    matchesRoute(
      pathname,
      ADMIN_ROUTES.PLATFORM_OWNERSHIP_AUDIT_EVENTS,
    )
  ) {
    return ADMIN_ROUTES.PLATFORM_OWNERSHIP_AUDIT_EVENTS;
  }

  if (
    matchesRoute(
      pathname,
      ADMIN_ROUTES.PLATFORM_OWNERSHIP_CHANGE_REQUESTS,
    )
  ) {
    return ADMIN_ROUTES.PLATFORM_OWNERSHIP_CHANGE_REQUESTS;
  }

  return ADMIN_ROUTES.PLATFORM_OWNERSHIP;
}

// =============================================================================
// Page Header
// =============================================================================

function PlatformOwnershipControlCenterHeader() {
  return (
    <header className="space-y-3">
      {/* ------------------------------------------------------------------- */}
      {/* Heading Identity                                                    */}
      {/* ------------------------------------------------------------------- */}

      <div className="flex items-start gap-3">
        <div
          className={[
            'flex h-11 w-11 shrink-0 items-center justify-center',
            'rounded-xl',
            'bg-[var(--brand-soft)]',
            'text-[var(--brand)]',
          ].join(' ')}
        >
          <ShieldCheck
            className="h-5 w-5"
            aria-hidden="true"
          />
        </div>

        <div className="min-w-0 space-y-1">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-secondary)]">
            Security & Governance
          </p>

          <h1 className="text-xl font-semibold tracking-tight text-[var(--foreground)] sm:text-2xl">
            Platform Ownership
          </h1>

          <p className="max-w-3xl text-sm leading-6 text-[var(--foreground-secondary)]">
            Manage platform ownership oversight, review ownership
            change requests and inspect the historical ownership
            audit trail.
          </p>
        </div>
      </div>
    </header>
  );
}

// =============================================================================
// Section Navigation
// =============================================================================

interface PlatformOwnershipTabNavigationProps {
  readonly items: readonly PlatformOwnershipNavigationItem[];
  readonly activeTabId: string;
}

function PlatformOwnershipTabNavigation({
  items,
  activeTabId,
}: PlatformOwnershipTabNavigationProps) {
  return (
    <nav
      aria-label="Platform Ownership sections"
      className="border-b border-[var(--border)]"
    >
      <ul className="flex flex-wrap items-center gap-1">
        {items.map((item) => {
          const isActive = item.id === activeTabId;

          return (
            <li key={item.id}>
              <Link
                href={item.href}
                aria-current={
                  isActive
                    ? 'page'
                    : undefined
                }
                className={[
                  'relative inline-flex min-h-11 items-center',
                  'px-4 py-2',
                  'text-sm font-medium',
                  'transition-colors',
                  'focus-visible:outline-2',
                  'focus-visible:outline-offset-2',
                  'focus-visible:outline-[var(--brand)]',
                  isActive
                    ? 'text-[var(--brand)]'
                    : [
                        'text-[var(--foreground-secondary)]',
                        'hover:text-[var(--foreground)]',
                      ].join(' '),
                ].join(' ')}
              >
                {item.label}

                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-[var(--brand)]"
                  />
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

// =============================================================================
// Layout
// =============================================================================

export default function AdminPlatformOwnershipLayout({
  children,
}: AdminPlatformOwnershipLayoutProps) {
  // ---------------------------------------------------------------------------
  // Current Route
  // ---------------------------------------------------------------------------

  const pathname = usePathname();

  // ---------------------------------------------------------------------------
  // Active Navigation
  // ---------------------------------------------------------------------------

  const activeTabId = resolveActivePlatformOwnershipTab(
    pathname,
  );

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div className="mx-auto w-full max-w-screen-2xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="space-y-8">

        {/* ----------------------------------------------------------------- */}
        {/* Control Center Header                                             */}
        {/* ----------------------------------------------------------------- */}

        <PlatformOwnershipControlCenterHeader />

        {/* ----------------------------------------------------------------- */}
        {/* Section Navigation                                               */}
        {/* ----------------------------------------------------------------- */}

        <div
          className={[
            'sticky top-[var(--admin-header-height,3.25rem)]',
            'z-30',
            'bg-[var(--background)]',
          ].join(' ')}
        >
          <PlatformOwnershipTabNavigation
            items={PLATFORM_OWNERSHIP_TABS}
            activeTabId={activeTabId}
          />
        </div>

        {/* ----------------------------------------------------------------- */}
        {/* Active Route Content                                             */}
        {/* ----------------------------------------------------------------- */}

        <main className="min-w-0">
          {children}
        </main>

      </div>
    </div>
  );
}
