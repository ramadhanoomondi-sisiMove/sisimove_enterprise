
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Support Control Center Layout
// -----------------------------------------------------------------------------
//
// Provides the shared layout for the Support Control Center.
//
// Responsibilities:
//
// - Provide a consistent Support Control Center page container.
// - Display the shared Support Control Center heading.
// - Provide navigation between Support resource sections.
// - Resolve the active navigation item from the current route.
// - Keep Support Cases active on individual case-detail routes.
// - Preserve the shared layout across nested Support pages.
//
// Navigation is route-driven and uses canonical ADMIN_ROUTES constants.
//
// This layout does NOT:
// - Fetch Support data.
// - Perform Support Case mutations.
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
  LifeBuoy,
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

interface SupportNavigationItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
}

const SUPPORT_TABS = [
  {
    id: ADMIN_ROUTES.SUPPORT_HOME,
    label: 'Overview',
    href: ADMIN_ROUTES.SUPPORT_HOME,
  },
  {
    id: ADMIN_ROUTES.SUPPORT_CASES,
    label: 'Support Cases',
    href: ADMIN_ROUTES.SUPPORT_CASES,
  },
] as const satisfies readonly SupportNavigationItem[];

// =============================================================================
// Types
// =============================================================================

interface AdminSupportLayoutProps {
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
 * Supports nested routes such as:
 * /admin/communications/support/cases/:publicId
 *
 * without incorrectly matching unrelated route prefixes.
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
 * Resolves the active Support navigation item.
 *
 * Case detail pages belong to the Support Cases section.
 * The overview is the default for the Support landing page.
 */
function resolveActiveSupportTab(
  pathname: string,
): string {
  if (
    matchesRoute(
      pathname,
      ADMIN_ROUTES.SUPPORT_CASES,
    )
  ) {
    return ADMIN_ROUTES.SUPPORT_CASES;
  }

  return ADMIN_ROUTES.SUPPORT_HOME;
}

// =============================================================================
// Page Header
// =============================================================================

function SupportControlCenterHeader() {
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
          <LifeBuoy
            className="h-5 w-5"
            aria-hidden="true"
          />
        </div>

        <div className="min-w-0 space-y-1">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-secondary)]">
            Communications
          </p>

          <h1 className="text-xl font-semibold tracking-tight text-[var(--foreground)] sm:text-2xl">
            Support Control Center
          </h1>

          <p className="max-w-3xl text-sm leading-6 text-[var(--foreground-secondary)]">
            Centralized support case management, member assistance,
            issue resolution and support operations.
          </p>
        </div>
      </div>
    </header>
  );
}

// =============================================================================
// Section Navigation
// =============================================================================

interface SupportTabNavigationProps {
  readonly items: readonly SupportNavigationItem[];
  readonly activeTabId: string;
}

function SupportTabNavigation({
  items,
  activeTabId,
}: SupportTabNavigationProps) {
  return (
    <nav
      aria-label="Support sections"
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

export default function AdminSupportLayout({
  children,
}: AdminSupportLayoutProps) {
  // ---------------------------------------------------------------------------
  // Current Route
  // ---------------------------------------------------------------------------

  const pathname = usePathname();

  // ---------------------------------------------------------------------------
  // Active Navigation
  // ---------------------------------------------------------------------------

  const activeTabId = resolveActiveSupportTab(pathname);

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div className="mx-auto w-full max-w-screen-2xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="space-y-8">

        {/* ----------------------------------------------------------------- */}
        {/* Control Center Header                                             */}
        {/* ----------------------------------------------------------------- */}

        <SupportControlCenterHeader />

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
          <SupportTabNavigation
            items={SUPPORT_TABS}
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
