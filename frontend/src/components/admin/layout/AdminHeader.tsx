
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Header
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - identify the administrative workspace;
// - provide navigation to Notifications and Messaging Control Centers;
// - expose the sidebar collapse/expand control.
// -----------------------------------------------------------------------------

import Link from 'next/link';

import {
  Bell,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
} from 'lucide-react';

import {
  ADMIN_ROUTES,
} from '@/foundation/routing/admin-routes';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

export interface AdminHeaderProps {
  readonly collapsed: boolean;
  readonly onToggleSidebar: () => void;
}

// -----------------------------------------------------------------------------
// Shared utility button styling
// -----------------------------------------------------------------------------

const utilityButtonClassName = `
  relative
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

export default function AdminHeader({
  collapsed,
  onToggleSidebar,
}: AdminHeaderProps) {
  return (
    <header
      className="
        sticky
        top-0
        z-20
        w-full
        border-b
        border-[var(--border)]
        bg-[var(--surface)]/95
        backdrop-blur
      "
    >
      <div
        className="
          flex
          min-h-[clamp(2.75rem,7vw,4rem)]
          w-full
          min-w-0
          items-center
          justify-between
          gap-[clamp(0.35rem,1.5vw,1rem)]
          px-[clamp(0.5rem,2.5vw,1.5rem)]
        "
      >
        {/* Workspace identity */}
        <div className="min-w-0 flex-1 overflow-hidden">
          <p className="truncate text-sm font-semibold text-[var(--foreground)]">
            Admin Workspace
          </p>

          <p className="truncate text-xs text-[var(--muted-foreground)]">
            sisiMove platform operations
          </p>
        </div>

        {/* Administrative utilities */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">

          {/* Notifications Control Center */}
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

          {/* Messaging Control Center */}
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

          {/* Sidebar toggle */}
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label={
              collapsed ? 'Expand sidebar' : 'Collapse sidebar'
            }
            aria-expanded={!collapsed}
            title={
              collapsed ? 'Expand sidebar' : 'Collapse sidebar'
            }
            className={`
              ${utilityButtonClassName}
              border
              border-[var(--border)]
            `}
          >
            {collapsed ? (
              <ChevronRight
                aria-hidden="true"
                className="h-4 w-4"
              />
            ) : (
              <ChevronLeft
                aria-hidden="true"
                className="h-4 w-4"
              />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
