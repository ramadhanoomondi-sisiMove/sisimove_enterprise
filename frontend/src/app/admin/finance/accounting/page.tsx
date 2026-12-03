
import {
  AccountingOverview,
} from '@/components/admin/finance/accounting/overview';

// -----------------------------------------------------------------------------
// sisiMove Admin — Accounting Control Center
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Provide the Accounting landing page.
// - Render the Accounting overview.
//
// Architecture:
// - Shared Accounting navigation belongs to the Accounting route layout.
// - Shared page container belongs to the Accounting route layout.
// - Overview data composition belongs to AccountingOverview.
// - Resource directories and reports have their own route segments.
// -----------------------------------------------------------------------------

export default function AdminAccountingPage() {
  return <AccountingOverview />;
}