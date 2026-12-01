
import { ADMIN_ROUTES } from '@/foundation/routing/admin-routes';

import {
  AccountingPageContainer,
  AccountingTabNavigation,
} from '@/components/admin/finance/accounting/layout';

import {
  AccountingOverview,
} from '@/components/admin/finance/accounting/overview';

// -----------------------------------------------------------------------------
// sisiMove Admin — Accounting Control Center
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Provide the Accounting landing page.
// - Display navigation to Accounting resource areas.
// - Render the Accounting overview.
//
// Architecture:
// - Overview data composition belongs to AccountingOverview.
// - Navigation URLs come from ADMIN_ROUTES.
// - Resource directories and reports have their own route segments.
// -----------------------------------------------------------------------------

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

export default function AdminAccountingPage() {
  return (
    <AccountingPageContainer size="2xl" className="py-6">
      <div className="space-y-8">
        <AccountingTabNavigation
          tabs={ACCOUNTING_TABS}
          activeTabId="overview"
          ariaLabel="Accounting sections"
        />

        <AccountingOverview />
      </div>
    </AccountingPageContainer>
  );
}
