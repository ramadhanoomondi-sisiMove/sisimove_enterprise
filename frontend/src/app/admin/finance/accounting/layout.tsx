
'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

import { ADMIN_ROUTES } from '@/foundation/routing/admin-routes';

import {
  AccountingPageContainer,
  AccountingTabNavigation,
} from '@/components/admin/finance/accounting/layout';

const ACCOUNTING_TABS = [
  {
    id: 'overview',
    label: 'Overview',
    href: ADMIN_ROUTES.FINANCE_ACCOUNTING,
  },
  {
    id: 'accounts',
    label: 'Chart of Accounts',
    href: ADMIN_ROUTES.FINANCE_ACCOUNTING_ACCOUNTS,
  },
  {
    id: 'journals',
    label: 'Journals',
    href: ADMIN_ROUTES.FINANCE_ACCOUNTING_JOURNALS,
  },
  {
    id: 'periods',
    label: 'Accounting Periods',
    href: ADMIN_ROUTES.FINANCE_ACCOUNTING_PERIODS,
  },
  {
    id: 'reports',
    label: 'Reports',
    href: ADMIN_ROUTES.FINANCE_ACCOUNTING_REPORTS,
  },
] as const;

interface AdminAccountingLayoutProps {
  readonly children: ReactNode;
}

export default function AdminAccountingLayout({
  children,
}: AdminAccountingLayoutProps) {
  const pathname = usePathname();

  const activeTabId =
    pathname === ADMIN_ROUTES.FINANCE_ACCOUNTING
      ? 'overview'
      : ACCOUNTING_TABS.find(
          (tab) =>
            tab.id !== 'overview' &&
            pathname.startsWith(tab.href),
        )?.id ?? 'overview';

  return (
    <AccountingPageContainer size="2xl" className="py-6">
      <div className="space-y-8">
        <div className="sticky top-[var(--admin-header-height,3.25rem)] z-30 bg-[var(--background)]">
          <AccountingTabNavigation
            tabs={ACCOUNTING_TABS}
            activeTabId={activeTabId}
            ariaLabel="Accounting sections"
          />
        </div>

        {children}
      </div>
    </AccountingPageContainer>
  );
}
