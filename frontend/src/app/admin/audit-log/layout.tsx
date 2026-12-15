
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Audit Log Layout
// -----------------------------------------------------------------------------
//
// Provides the shared layout for the Admin Audit Log Control Center.
//
// Responsibilities:
// - Provide a consistent Audit Log page container.
// - Display the shared Audit Log heading.
// - Provide navigation between Audit Log resource sections.
// - Resolve the active navigation item from the current route.
// - Keep Events active on individual event-detail routes.
// - Preserve the shared layout across nested Audit Log pages.
//
// Navigation is route-driven and uses canonical ADMIN_ROUTES constants.
//
// This layout does NOT:
// - Fetch audit events or statistics.
// - Perform audit log mutations.
// - Expose raw event payloads or sensitive metadata.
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

interface AuditLogNavigationItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
}

const AUDIT_LOG_TABS = [
  {
    id: ADMIN_ROUTES.AUDIT_LOG,
    label: 'Overview',
    href: ADMIN_ROUTES.AUDIT_LOG,
  },
  {
    id: ADMIN_ROUTES.AUDIT_LOG_EVENTS,
    label: 'Events',
    href: ADMIN_ROUTES.AUDIT_LOG_EVENTS,
  },
  {
    id: ADMIN_ROUTES.AUDIT_LOG_STATISTICS,
    label: 'Statistics',
    href: ADMIN_ROUTES.AUDIT_LOG_STATISTICS,
  },
  {
    id: ADMIN_ROUTES.AUDIT_LOG_EXPORT,
    label: 'Export',
    href: ADMIN_ROUTES.AUDIT_LOG_EXPORT,
  },
] as const satisfies readonly AuditLogNavigationItem[];

// =============================================================================
// Types
// =============================================================================

interface AdminAuditLogLayoutProps {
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
 * Resolves the active Audit Log navigation item.
 *
 * Individual audit event detail pages belong to the Events section.
 *
 * The overview is the default for the Audit Log landing page.
 */
function resolveActiveAuditLogTab(
  pathname: string,
): string {
  if (
    matchesRoute(
      pathname,
      ADMIN_ROUTES.AUDIT_LOG_EVENTS,
    )
  ) {
    return ADMIN_ROUTES.AUDIT_LOG_EVENTS;
  }

  if (
    matchesRoute(
      pathname,
      ADMIN_ROUTES.AUDIT_LOG_STATISTICS,
    )
  ) {
    return ADMIN_ROUTES.AUDIT_LOG_STATISTICS;
  }

  if (
    matchesRoute(
      pathname,
      ADMIN_ROUTES.AUDIT_LOG_EXPORT,
    )
  ) {
    return ADMIN_ROUTES.AUDIT_LOG_EXPORT;
  }

  return ADMIN_ROUTES.AUDIT_LOG;
}

// =============================================================================
// Page Header
// =============================================================================

function AuditLogControlCenterHeader() {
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
            Audit Log
          </h1>

          <p className="max-w-3xl text-sm leading-6 text-[var(--foreground-secondary)]">
            Monitor administrative and platform activity, inspect
            historical audit events, review operational statistics
            and export audit records for authorized oversight.
          </p>
        </div>
      </div>
    </header>
  );
}

// =============================================================================
// Section Navigation
// =============================================================================

interface AuditLogTabNavigationProps {
  readonly items: readonly AuditLogNavigationItem[];
  readonly activeTabId: string;
}

function AuditLogTabNavigation({
  items,
  activeTabId,
}: AuditLogTabNavigationProps) {
  return (
    <nav
      aria-label="Audit Log sections"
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

export default function AdminAuditLogLayout({
  children,
}: AdminAuditLogLayoutProps) {
  // ---------------------------------------------------------------------------
  // Current Route
  // ---------------------------------------------------------------------------

  const pathname = usePathname();

  // ---------------------------------------------------------------------------
  // Active Navigation
  // ---------------------------------------------------------------------------

  const activeTabId = resolveActiveAuditLogTab(pathname);

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div className="mx-auto w-full max-w-screen-2xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="space-y-8">

        {/* ----------------------------------------------------------------- */}
        {/* Control Center Header                                             */}
        {/* ----------------------------------------------------------------- */}

        <AuditLogControlCenterHeader />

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
          <AuditLogTabNavigation
            items={AUDIT_LOG_TABS}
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
