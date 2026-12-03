
'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

import { ADMIN_ROUTES } from '@/foundation/routing/admin-routes';

import {
  CommissionPageContainer,
} from '@/components/admin/finance/commissions/layout';

import {
  CommissionTabNavigation,
  type CommissionTabItem,
} from '@/components/admin/finance/commissions/layout/CommissionTabNavigation';

// -----------------------------------------------------------------------------
// sisiMove Admin — Commission Workspace Layout
// -----------------------------------------------------------------------------

const COMMISSION_TABS: readonly CommissionTabItem[] = [
  {
    label: 'Overview',
    href: ADMIN_ROUTES.FINANCE_COMMISSIONS,
  },
  {
    label: 'Booking Commissions',
    href: ADMIN_ROUTES.FINANCE_BOOKING_COMMISSIONS,
  },
  {
    label: 'Earning Commissions',
    href: ADMIN_ROUTES.FINANCE_EARNING_COMMISSIONS,
  },
  {
    label: 'Commission Rules',
    href: ADMIN_ROUTES.FINANCE_COMMISSION_RULES,
  },
] as const;

function resolveActiveCommissionHref(pathname: string): string {
  const normalizedPath =
    pathname.replace(/\/+$/, '') || '/';

  const matchingTab = COMMISSION_TABS
    .filter((tab) => {
      const normalizedHref =
        tab.href.replace(/\/+$/, '');

      return (
        normalizedPath === normalizedHref ||
        normalizedPath.startsWith(`${normalizedHref}/`)
      );
    })
    .sort((a, b) => b.href.length - a.href.length)[0];

  return matchingTab?.href ?? ADMIN_ROUTES.FINANCE_COMMISSIONS;
}

interface AdminCommissionsLayoutProps {
  readonly children: ReactNode;
}

export default function AdminCommissionsLayout({
  children,
}: AdminCommissionsLayoutProps) {
  const pathname = usePathname();

  const activeHref = resolveActiveCommissionHref(pathname);

  return (
    <CommissionPageContainer size="2xl" className="py-6">
      <div className="space-y-8">
        <div className="sticky top-[var(--admin-header-height,3.25rem)] z-30 bg-[var(--background)]">
          <CommissionTabNavigation
            items={COMMISSION_TABS}
            activeHref={activeHref}
            ariaLabel="Commission sections"
          />
        </div>

        {children}
      </div>
    </CommissionPageContainer>
  );
}
