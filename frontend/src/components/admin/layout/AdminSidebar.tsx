
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Sidebar Navigation
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display grouped Super Admin navigation.
// - Support expanded and collapsed sidebar layouts.
// - Provide expandable Authentication, Access Control,
//   Trust & Reputation and Finance navigation.
// - Highlight active navigation destinations.
// - Provide access to the main application.
// - Coordinate logout.
//
// Architecture:
// - Canonical routes belong to ADMIN_ROUTES and AUTHENTICATED_ROUTES.
// - Navigation groups are presentation and navigation configuration.
// - Expandable parents are non-navigable disclosure controls.
// - Child items own actual navigation destinations.
// - Logout behaviour belongs to the authentication feature.
// -----------------------------------------------------------------------------

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import {
  Activity,
  Award,
  BadgeCheck,
  Banknote,
  BriefcaseBusiness,
  Building2,
  ChartNoAxesColumn,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  CreditCard,
  FileDown,
  FileSearch,
  Fingerprint,
  Landmark,
  LayoutDashboard,
  Link2,
  LogOut,
  MessageSquare,
  MonitorSmartphone,
  Network,
  RotateCcw,
  Route,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Store,
  Users,
  Wallet,
  KeyRound,
  Bell,
  LifeBuoy,
} from 'lucide-react';

import {
  ADMIN_ROUTES,
} from '@/foundation/routing/admin-routes';

import {
  AUTHENTICATED_ROUTES,
} from '@/foundation/routing/authenticated-routes';

import {
  useLogout,
} from '@/features/authentication/logout';

// -----------------------------------------------------------------------------
// Navigation Configuration
// -----------------------------------------------------------------------------

const NAVIGATION_GROUPS = [
  {
    label: 'Platform Overview',
    items: [
      {
        label: 'Overview',
        href: ADMIN_ROUTES.HOME,
        icon: LayoutDashboard,
      },
    ],
  },
  {
    label: 'People & Trust',
    items: [
      {
        label: 'Members',
        href: ADMIN_ROUTES.MEMBERS,
        icon: Users,
      },
      {
        label: 'Verifications',
        href: ADMIN_ROUTES.VERIFICATIONS,
        icon: BadgeCheck,
      },
      {
        label: 'Trust & Reputation',
        href: ADMIN_ROUTES.TRUST,
        icon: ShieldCheck,
      },
      {
        label: 'Assets',
        href: ADMIN_ROUTES.ASSETS,
        icon: FileSearch,
      },
    ],
  },
  {
    label: 'Journey Operations',
    items: [
      {
        label: 'Journeys',
        href: ADMIN_ROUTES.JOURNEYS,
        icon: Route,
      },
      {
        label: 'Bookings',
        href: ADMIN_ROUTES.BOOKINGS,
        icon: ClipboardList,
      },
      {
        label: 'Booking Cancellations',
        href: ADMIN_ROUTES.BOOKING_CANCELLATIONS,
        icon: Activity,
      },
      {
        label: 'Boarding',
        href: ADMIN_ROUTES.BOARDING,
        icon: BriefcaseBusiness,
      },
      {
        label: 'Journey Completion',
        href: ADMIN_ROUTES.JOURNEY_COMPLETION,
        icon: BadgeCheck,
      },
    ],
  },
{
  label: 'Communications',
  items: [
    {
      label: 'Messaging Control Center',
      href: ADMIN_ROUTES.MESSAGING_HOME,
      icon: MessageSquare,
    },
    {
      label: 'Conversations',
      href: ADMIN_ROUTES.MESSAGING_CONVERSATIONS,
      icon: Users,
    },
    {
      label: 'Messages',
      href: ADMIN_ROUTES.MESSAGING_MESSAGES,
      icon: MessageSquare,
    },
    {
      label: 'Notifications Control Center',
      href: ADMIN_ROUTES.NOTIFICATIONS_HOME,
      icon: Bell,
    },
    {
      label: 'Support Control Center',
      href: ADMIN_ROUTES.SUPPORT_HOME,
      icon: LifeBuoy,
    },
    {
      label: 'Support Cases',
      href: ADMIN_ROUTES.SUPPORT_CASES,
      icon: ClipboardList,
    },
  ],
},
  {
    label: 'Finance & Transactions',
    items: [
      {
        label: 'Finance Control Center',
        href: ADMIN_ROUTES.FINANCE_HOME,
        icon: Wallet,
      },
    ],
  },
  {
    label: 'Security & Governance',
    items: [
      {
        label: 'Authentication',
        href: ADMIN_ROUTES.AUTHENTICATIONS,
        icon: KeyRound,
      },
      {
        label: 'Access Control',
        href: ADMIN_ROUTES.IDENTITIES,
        icon: Fingerprint,
      },
        {
        label: 'Audit Log',
        href: ADMIN_ROUTES.AUDIT_LOG,
        icon: Activity,
      },
      {
        label: 'Audit Events',
        href: ADMIN_ROUTES.AUDIT_LOG_EVENTS,
        icon: ClipboardList,
      },
      {
        label: 'Audit Statistics',
        href: ADMIN_ROUTES.AUDIT_LOG_STATISTICS,
        icon: ChartNoAxesColumn,
      },
      {
        label: 'Export Audit Events',
        href: ADMIN_ROUTES.AUDIT_LOG_EXPORT,
        icon: FileDown,
      },
      {
        label: 'Platform Ownership',
        href: ADMIN_ROUTES.PLATFORM_OWNERSHIP,
        icon: ShieldCheck,
      },
      {
        label: 'Ownership Change Requests',
        href: ADMIN_ROUTES.PLATFORM_OWNERSHIP_CHANGE_REQUESTS,
        icon: ClipboardList,
      },
      {
        label: 'Ownership Audit Events',
        href: ADMIN_ROUTES.PLATFORM_OWNERSHIP_AUDIT_EVENTS,
        icon: Activity,
      },
    ],
  },
] as const;

// -----------------------------------------------------------------------------
// Authentication Navigation
// -----------------------------------------------------------------------------

const AUTH_CHILDREN = [
  {
    label: 'Authentications',
    href: ADMIN_ROUTES.AUTHENTICATIONS,
    icon: ShieldCheck,
  },
  {
    label: 'Sessions',
    href: ADMIN_ROUTES.SESSIONS,
    icon: MonitorSmartphone,
  },
  {
    label: 'Devices',
    href: ADMIN_ROUTES.DEVICES,
    icon: MonitorSmartphone,
  },
  {
    label: 'OTP Challenges',
    href: ADMIN_ROUTES.OTP_CHALLENGES,
    icon: KeyRound,
  },
  {
    label: 'Recoveries',
    href: ADMIN_ROUTES.RECOVERIES,
    icon: RotateCcw,
  },
] as const;

// -----------------------------------------------------------------------------
// Access Control Navigation
// -----------------------------------------------------------------------------

const ACCESS_CONTROL_CHILDREN = [
  {
    label: 'Identities',
    href: ADMIN_ROUTES.IDENTITIES,
    icon: Fingerprint,
  },
  {
    label: 'Permissions',
    href: ADMIN_ROUTES.PERMISSIONS,
    icon: ShieldCheck,
  },
  {
    label: 'Roles',
    href: ADMIN_ROUTES.ROLES,
    icon: Users,
  },
  {
    label: 'Role Permissions',
    href: ADMIN_ROUTES.ROLE_PERMISSIONS,
    icon: Link2,
  },
] as const;

// -----------------------------------------------------------------------------
// Trust Navigation
// -----------------------------------------------------------------------------

const TRUST_CHILDREN = [
  {
    label: 'Trust Profiles',
    href: ADMIN_ROUTES.TRUST_PROFILES,
    icon: Users,
  },
  {
    label: 'Ratings',
    href: ADMIN_ROUTES.TRUST_RATINGS,
    icon: Award,
  },
  {
    label: 'Reviews',
    href: ADMIN_ROUTES.TRUST_REVIEWS,
    icon: ClipboardList,
  },
  {
    label: 'Badges',
    href: ADMIN_ROUTES.TRUST_BADGES,
    icon: Award,
  },
  {
    label: 'Moderation',
    href: ADMIN_ROUTES.TRUST_MODERATION,
    icon: ShieldAlert,
  },
  {
    label: 'Trust Events',
    href: ADMIN_ROUTES.TRUST_EVENTS,
    icon: Activity,
  },
] as const;

// -----------------------------------------------------------------------------
// Finance Navigation
// -----------------------------------------------------------------------------

const FINANCE_CHILDREN = [
  {
    label: 'Accounts & Balances',
    href: ADMIN_ROUTES.FINANCE_ACCOUNTS,
    icon: Building2,
  },
  {
    label: 'Payments',
    href: ADMIN_ROUTES.FINANCE_PAYMENTS,
    icon: Wallet,
  },
  {
    label: 'Payment Methods',
    href: ADMIN_ROUTES.FINANCE_PAYMENT_METHODS,
    icon: CreditCard,
  },
  {
    label: 'Payment Providers',
    href: ADMIN_ROUTES.FINANCE_PROVIDERS,
    icon: Network,
  },
  {
    label: 'Transactions & Ledger',
    href: ADMIN_ROUTES.FINANCE_TRANSACTIONS,
    icon: CreditCard,
  },
  {
    label: 'Commissions',
    href: ADMIN_ROUTES.FINANCE_COMMISSIONS,
    icon: Banknote,
  },
  {
    label: 'Settlements',
    href: ADMIN_ROUTES.FINANCE_SETTLEMENTS,
    icon: Scale,
  },
  {
    label: 'Disbursements',
    href: ADMIN_ROUTES.FINANCE_DISBURSEMENTS,
    icon: Banknote,
  },
  {
    label: 'Withdrawals',
    href: ADMIN_ROUTES.FINANCE_WITHDRAWALS,
    icon: Wallet,
  },
  {
    label: 'Account Holds',
    href: ADMIN_ROUTES.FINANCE_HOLDS,
    icon: ShieldAlert,
  },
  {
    label: 'Accounting',
    href: ADMIN_ROUTES.FINANCE_ACCOUNTING,
    icon: Landmark,
  },
] as const;

// -----------------------------------------------------------------------------
// Navigation Helpers
// -----------------------------------------------------------------------------

function isNavigationActive(
  pathname: string,
  href: string,
): boolean {
  // Audit Log overview must only be active on its landing page.
  if (href === ADMIN_ROUTES.AUDIT_LOG) {
    return pathname === href;
  }

  return (
    pathname === href ||
    pathname.startsWith(`${href}/`)
  );
}

function isAnyChildActive(
  pathname: string,
  children: readonly { readonly href: string }[],
): boolean {
  return children.some((child) =>
    isNavigationActive(pathname, child.href),
  );
}

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

interface AdminSidebarProps {
  readonly pathname: string;
  readonly collapsed: boolean;
  readonly onNavigate?: () => void;
}

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export default function AdminSidebar({
  pathname,
  collapsed,
  onNavigate,
}: AdminSidebarProps) {
  const router = useRouter();

  const {
    logout,
    isLoggingOut,
  } = useLogout();

  // ---------------------------------------------------------------------------
  // Navigation State
  // ---------------------------------------------------------------------------

  const isAuthRoute = isAnyChildActive(
    pathname,
    AUTH_CHILDREN,
  );

  const isAccessControlRoute = isAnyChildActive(
    pathname,
    ACCESS_CONTROL_CHILDREN,
  );

  const isTrustRoute = isAnyChildActive(
    pathname,
    TRUST_CHILDREN,
  );

  const isFinanceRoute = isAnyChildActive(
    pathname,
    FINANCE_CHILDREN,
  );

  interface NavigationState {
    pathname: string;
    authExpanded: boolean;
    accessControlExpanded: boolean;
    trustExpanded: boolean;
    financeExpanded: boolean;
  }

  const [navigationState, setNavigationState] =
    useState<NavigationState>(() => ({
      pathname,
      authExpanded: isAuthRoute,
      accessControlExpanded: isAccessControlRoute,
      trustExpanded: isTrustRoute,
      financeExpanded: isFinanceRoute,
    }));

  // Preserve expansion preferences across navigation.
  // Automatically expand the group containing the active route.

  if (navigationState.pathname !== pathname) {
    setNavigationState({
      pathname,
      authExpanded: isAuthRoute
        ? true
        : navigationState.authExpanded,
      accessControlExpanded: isAccessControlRoute
        ? true
        : navigationState.accessControlExpanded,
      trustExpanded: isTrustRoute
        ? true
        : navigationState.trustExpanded,
      financeExpanded: isFinanceRoute
        ? true
        : navigationState.financeExpanded,
    });
  }

  const {
    authExpanded,
    accessControlExpanded,
    trustExpanded,
    financeExpanded,
  } = navigationState;

  const setAuthExpanded = (
    updater: (value: boolean) => boolean,
  ) => {
    setNavigationState((previous) => ({
      ...previous,
      authExpanded: updater(previous.authExpanded),
    }));
  };

  const setAccessControlExpanded = (
    updater: (value: boolean) => boolean,
  ) => {
    setNavigationState((previous) => ({
      ...previous,
      accessControlExpanded: updater(
        previous.accessControlExpanded,
      ),
    }));
  };

  const setTrustExpanded = (
    updater: (value: boolean) => boolean,
  ) => {
    setNavigationState((previous) => ({
      ...previous,
      trustExpanded: updater(previous.trustExpanded),
    }));
  };

  const setFinanceExpanded = (
    updater: (value: boolean) => boolean,
  ) => {
    setNavigationState((previous) => ({
      ...previous,
      financeExpanded: updater(previous.financeExpanded),
    }));
  };

  // ---------------------------------------------------------------------------
  // Logout
  // ---------------------------------------------------------------------------

  const handleLogout = async (): Promise<void> => {
    try {
      await logout();

      router.replace('/login');
    } catch {
      // Preserve the current page if logout fails.
      // The logout hook retains its error state.
    }
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <aside
      className={[
        'flex h-full flex-col',
        'border-r border-slate-200 bg-white',
        collapsed ? 'w-[76px]' : 'w-[260px]',
      ].join(' ')}
    >
      {/* ------------------------------------------------------------------ */}
      {/* Brand                                                              */}
      {/* ------------------------------------------------------------------ */}

      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-slate-100 px-5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white">
          sM
        </div>

        {!collapsed && (
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-slate-900">
              sisiMove
            </p>

            <p className="text-xs text-slate-500">
              Super Admin
            </p>
          </div>
        )}
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Grouped Navigation                                                 */}
      {/* ------------------------------------------------------------------ */}

      <nav
        aria-label="Super Admin navigation"
        className="flex-1 space-y-4 overflow-y-auto p-3"
      >
        {NAVIGATION_GROUPS.map((group) => (
          <section key={group.label}>
            {!collapsed && (
              <p className="px-3 pb-2 pt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                {group.label}
              </p>
            )}

            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;

                const isAuthParent =
                  item.label === 'Authentication';

                const isAccessControlParent =
                  item.label === 'Access Control';

                const isTrustParent =
                  item.href === ADMIN_ROUTES.TRUST;

                const isFinanceParent =
                  item.href === ADMIN_ROUTES.FINANCE_HOME;

                const isExpandable =
                  isAuthParent ||
                  isAccessControlParent ||
                  isTrustParent ||
                  isFinanceParent;

                const active = isAuthParent
                  ? isAuthRoute
                  : isAccessControlParent
                    ? isAccessControlRoute
                    : isTrustParent
                      ? isTrustRoute
                      : isFinanceParent
                        ? isFinanceRoute
                        : isNavigationActive(
                            pathname,
                            item.href,
                          );

                // ---------------------------------------------------------
                // Expandable Navigation Groups
                // ---------------------------------------------------------

                if (isExpandable) {
                  const children = isAuthParent
                    ? AUTH_CHILDREN
                    : isAccessControlParent
                      ? ACCESS_CONTROL_CHILDREN
                      : isTrustParent
                        ? TRUST_CHILDREN
                        : FINANCE_CHILDREN;

                  const expanded = isAuthParent
                    ? authExpanded
                    : isAccessControlParent
                      ? accessControlExpanded
                      : isTrustParent
                        ? trustExpanded
                        : financeExpanded;

                  const setExpanded = isAuthParent
                    ? setAuthExpanded
                    : isAccessControlParent
                      ? setAccessControlExpanded
                      : isTrustParent
                        ? setTrustExpanded
                        : setFinanceExpanded;

                  const parentLabel = item.label;

                  const childrenId = isAuthParent
                    ? 'auth-navigation-children'
                    : isAccessControlParent
                      ? 'access-control-navigation-children'
                      : isTrustParent
                        ? 'trust-navigation-children'
                        : 'finance-navigation-children';

                  return (
                    <div
                      key={item.href}
                      className="space-y-1"
                    >
                      {/* Parent is a disclosure button, never a link. */}

                      <button
                        type="button"
                        onClick={() => {
                          setExpanded((value) => !value);
                        }}
                        title={
                          collapsed
                            ? parentLabel
                            : undefined
                        }
                        aria-label={
                          expanded
                            ? `Collapse ${parentLabel} submenu`
                            : `Expand ${parentLabel} submenu`
                        }
                        aria-expanded={expanded}
                        aria-controls={childrenId}
                        className={[
                          'flex min-h-10 w-full items-center gap-3',
                          'rounded-lg px-3 py-2',
                          'text-sm transition-colors',
                          'focus-visible:outline-none',
                          'focus-visible:ring-2 focus-visible:ring-blue-500',
                          collapsed ? 'justify-center' : '',
                          active
                            ? 'bg-blue-50 font-semibold text-blue-700'
                            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                        ].join(' ')}
                      >
                        <Icon className="h-[18px] w-[18px] shrink-0" />

                        {!collapsed && (
                          <>
                            <span className="min-w-0 flex-1 truncate text-left">
                              {item.label}
                            </span>

                            {expanded ? (
                              <ChevronDown className="h-4 w-4 shrink-0" />
                            ) : (
                              <ChevronRight className="h-4 w-4 shrink-0" />
                            )}
                          </>
                        )}
                      </button>

                      {/* Child Navigation Links */}

                      {expanded && (
                        <div
                          id={childrenId}
                          className={
                            collapsed
                              ? 'space-y-1'
                              : 'ml-5 space-y-1 border-l border-slate-200 pl-3'
                          }
                        >
                          {children.map((child) => {
                            const ChildIcon = child.icon;

                            const childActive =
                              isNavigationActive(
                                pathname,
                                child.href,
                              );

                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                onClick={onNavigate}
                                title={
                                  collapsed
                                    ? child.label
                                    : undefined
                                }
                                aria-current={
                                  childActive
                                    ? 'page'
                                    : undefined
                                }
                                className={[
                                  'flex min-h-9 items-center gap-3',
                                  'rounded-lg px-3 py-2',
                                  'text-sm transition-colors',
                                  collapsed ? 'justify-center' : '',
                                  childActive
                                    ? 'bg-blue-50 font-semibold text-blue-700'
                                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900',
                                ].join(' ')}
                              >
                                <ChildIcon className="h-4 w-4 shrink-0" />

                                {!collapsed && (
                                  <span className="truncate">
                                    {child.label}
                                  </span>
                                )}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                }

                // ---------------------------------------------------------
                // Standard Navigation Links
                // ---------------------------------------------------------

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    title={
                      collapsed
                        ? item.label
                        : undefined
                    }
                    aria-current={
                      active ? 'page' : undefined
                    }
                    className={[
                      'flex min-h-10 items-center gap-3',
                      'rounded-lg px-3 py-2',
                      'text-sm transition-colors',
                      collapsed ? 'justify-center' : '',
                      active
                        ? 'bg-blue-50 font-semibold text-blue-700'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                    ].join(' ')}
                  >
                    <Icon className="h-[18px] w-[18px] shrink-0" />

                    {!collapsed && (
                      <span className="truncate">
                        {item.label}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </nav>

      {/* ------------------------------------------------------------------ */}
      {/* Footer Actions                                                     */}
      {/* ------------------------------------------------------------------ */}

      <div className="space-y-3 border-t border-slate-100 p-4">
        <Link
          href={AUTHENTICATED_ROUTES.HOME}
          onClick={onNavigate}
          title={collapsed ? 'Open Main App' : undefined}
          className={[
            'flex min-h-10 w-full items-center gap-3',
            'rounded-lg px-3 py-2',
            'text-sm text-slate-600 transition-colors',
            'hover:bg-blue-50 hover:text-blue-700',
            collapsed ? 'justify-center' : '',
          ].join(' ')}
        >
          <Store className="h-[18px] w-[18px] shrink-0" />

          {!collapsed && (
            <span className="truncate">
              Open Main App
            </span>
          )}
        </Link>

        {!collapsed && (
          <p className="text-xs leading-5 text-slate-500">
            Platform-wide administration
            <br />
            Access subject to permissions
          </p>
        )}

        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          title={collapsed ? 'Log out' : undefined}
          aria-label={
            isLoggingOut ? 'Logging out' : 'Log out'
          }
          className={[
            'flex min-h-10 w-full items-center gap-3',
            'rounded-lg px-3 py-2',
            'text-sm text-red-600 transition-colors',
            'hover:bg-red-50',
            'disabled:cursor-not-allowed disabled:opacity-60',
            collapsed ? 'justify-center' : '',
          ].join(' ')}
        >
          <LogOut className="h-[18px] w-[18px] shrink-0" />

          {!collapsed && (
            <span>
              {isLoggingOut ? 'Logging out...' : 'Log out'}
            </span>
          )}
        </button>
      </div>
    </aside>
  );
}
