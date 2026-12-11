
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Mobile Header
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - identify the administrative workspace;
// - provide Notifications and Messaging entry points;
// - expose the mobile navigation menu toggle.
// -----------------------------------------------------------------------------

import Link from 'next/link';

import {
  Bell,
  Menu,
  MessageSquare,
  X,
} from 'lucide-react';

import {
  ADMIN_ROUTES,
} from '@/foundation/routing/admin-routes';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

export interface AdminMobileHeaderProps {
  readonly mobileOpen: boolean;
  readonly onToggleMenu: () => void;
}

// -----------------------------------------------------------------------------
// Utility Button Styling
// -----------------------------------------------------------------------------

const utilityButtonClassName = `
  inline-flex
  h-9
  w-9
  shrink-0
  items-center
  justify-center
  rounded-lg
  text-[var(--muted-foreground)]
  transition-colors
  hover:bg-[var(--muted)]
  hover:text-[var(--foreground)]
  focus-visible:outline-none
  focus-visible:ring-2
  focus-visible:ring-[var(--ring)]
`;

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export default function AdminMobileHeader({
  mobileOpen,
  onToggleMenu,
}: AdminMobileHeaderProps) {
  return (
    <header className="sticky top-0 z-40 flex min-h-14 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)]/95 px-4 backdrop-blur lg:hidden">

      {/* Workspace Identity */}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-[var(--foreground)]">
          Admin Workspace
        </p>

        <p className="truncate text-xs text-[var(--muted-foreground)]">
          sisiMove platform operations
        </p>
      </div>

      {/* Administrative Shortcuts */}
      <div className="flex shrink-0 items-center gap-1">

        {/* Notifications */}
        <Link
          href={ADMIN_ROUTES.NOTIFICATIONS_HOME}
          aria-label="Open Notifications Control Center"
          title="Notifications"
          className={utilityButtonClassName}
        >
          <Bell
            aria-hidden="true"
            className="h-[18px] w-[18px]"
          />
        </Link>

        {/* Messaging */}
        <Link
          href={ADMIN_ROUTES.MESSAGING_HOME}
          aria-label="Open Messaging Control Center"
          title="Messages"
          className={utilityButtonClassName}
        >
          <MessageSquare
            aria-hidden="true"
            className="h-[18px] w-[18px]"
          />
        </Link>

        {/* Mobile Navigation Toggle */}
        <button
          type="button"
          onClick={onToggleMenu}
          aria-label={
            mobileOpen ? 'Close admin menu' : 'Open admin menu'
          }
          aria-expanded={mobileOpen}
          aria-controls="admin-mobile-navigation"
          title={mobileOpen ? 'Close menu' : 'Open menu'}
          className="
            inline-flex
            h-9
            w-9
            shrink-0
            items-center
            justify-center
            rounded-lg
            border
            border-[var(--border)]
            text-[var(--muted-foreground)]
            transition-colors
            hover:bg-[var(--muted)]
            hover:text-[var(--foreground)]
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-[var(--ring)]
          "
        >
          {mobileOpen ? (
            <X
              aria-hidden="true"
              className="h-5 w-5"
            />
          ) : (
            <Menu
              aria-hidden="true"
              className="h-5 w-5"
            />
          )}
        </button>
      </div>
    </header>
  );
}
