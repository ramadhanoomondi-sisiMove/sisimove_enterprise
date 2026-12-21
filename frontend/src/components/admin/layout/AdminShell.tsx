
'use client';

// -----------------------------------------------------------------------------
// Path: src/components/admin/layout/AdminShell.tsx
// -----------------------------------------------------------------------------
//
// sisiMove — Admin Shell
//
// Responsibilities:
// - provide the administrative application layout;
// - manage desktop sidebar collapse state;
// - manage mobile navigation drawer state;
// - close mobile navigation after route navigation;
// - prevent background scrolling while the mobile drawer is open;
// - support Escape-key dismissal of the mobile drawer.
//
// Header responsibilities:
// - AdminHeader provides the desktop administrative utilities,
//   including the live AdminNotificationBell.
// - AdminMobileHeader provides the mobile administrative utilities,
//   including the live AdminNotificationBell.
//
// -----------------------------------------------------------------------------

import {
  usePathname,
} from 'next/navigation';

import {
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

import AdminHeader from './AdminHeader';
import AdminMobileHeader from './AdminMobileHeader';
import AdminSidebar from './AdminSidebar';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

interface AdminShellProps {
  readonly children: ReactNode;
}

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export default function AdminShell({
  children,
}: AdminShellProps) {
  // ---------------------------------------------------------------------------
  // Current Route
  // ---------------------------------------------------------------------------

  const pathname = usePathname();

  // ---------------------------------------------------------------------------
  // Navigation State
  // ---------------------------------------------------------------------------

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // ---------------------------------------------------------------------------
  // Desktop Sidebar
  // ---------------------------------------------------------------------------

  const toggleSidebar = useCallback(() => {
    setCollapsed((current) => !current);
  }, []);

  // ---------------------------------------------------------------------------
  // Mobile Navigation
  // ---------------------------------------------------------------------------

  const toggleMobileMenu = useCallback(() => {
    setMobileOpen((current) => !current);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileOpen(false);
  }, []);

  // Close the mobile drawer after navigation.
  const handleNavigate = closeMobileMenu;

  // ---------------------------------------------------------------------------
  // Mobile Drawer Scroll and Keyboard Management
  // ---------------------------------------------------------------------------

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMobileMenu();
      }
    };

    document.body.style.overflow = 'hidden';

    document.addEventListener(
      'keydown',
      handleKeyDown,
    );

    return () => {
      document.body.style.overflow = previousOverflow;

      document.removeEventListener(
        'keydown',
        handleKeyDown,
      );
    };
  }, [mobileOpen, closeMobileMenu]);

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div className="min-h-screen min-w-0 bg-[var(--background)] text-[var(--foreground)]">

      {/* ---------------------------------------------------------------------
          Desktop Sidebar
          Visible at lg and above.
      --------------------------------------------------------------------- */}

      <div className="fixed inset-y-0 left-0 z-30 hidden lg:block">
        <AdminSidebar
          pathname={pathname}
          collapsed={collapsed}
        />
      </div>

      {/* ---------------------------------------------------------------------
          Desktop Workspace
      --------------------------------------------------------------------- */}

      <div
        className={[
          'hidden',
          'min-h-screen',
          'min-w-0',
          'flex-col',
          'transition-[padding]',
          'duration-200',
          'lg:flex',
          collapsed
            ? 'lg:pl-[76px]'
            : 'lg:pl-[260px]',
        ].join(' ')}
      >
        {/* Desktop Header */}
        <AdminHeader
          collapsed={collapsed}
          onToggleSidebar={toggleSidebar}
        />

        {/* Desktop Content */}
        <main className="min-w-0 flex-1 p-[clamp(1rem,2.5vw,2rem)]">
          {children}
        </main>
      </div>

      {/* ---------------------------------------------------------------------
          Mobile Workspace
          Visible below lg.
      --------------------------------------------------------------------- */}

      <div className="min-w-0 lg:hidden">

        {/* Mobile Header */}
        <AdminMobileHeader
          mobileOpen={mobileOpen}
          onToggleMenu={toggleMobileMenu}
        />

        {/* Mobile Content */}
        <main className="min-w-0 p-[clamp(0.75rem,3vw,1.5rem)]">
          {children}
        </main>

        {/* -------------------------------------------------------------------
            Mobile Sidebar Drawer
        ------------------------------------------------------------------- */}

        {mobileOpen && (
          <div
            className="fixed inset-0 z-50 flex lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Admin navigation menu"
          >
            {/* Sidebar Panel */}
            <div
              id="admin-mobile-navigation"
              className="
                h-full
                w-[min(84vw,260px)]
                shrink-0
                overflow-hidden
                bg-white
                shadow-xl
              "
            >
              <AdminSidebar
                pathname={pathname}
                collapsed={false}
                onNavigate={handleNavigate}
              />
            </div>

            {/* Backdrop */}
            <button
              type="button"
              aria-label="Close admin navigation"
              onClick={closeMobileMenu}
              className="min-w-0 flex-1 bg-slate-950/50"
            />
          </div>
        )}
      </div>
    </div>
  );
}
