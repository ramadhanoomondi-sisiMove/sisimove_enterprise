
import { AccountingLoadingState } from '@/components/admin/finance/accounting/shared';

// -----------------------------------------------------------------------------
// sisiMove Admin — Accounting Route Loading
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Provide immediate visual feedback while the Accounting route loads.
// - Reuse the shared Accounting loading presentation.
//
// Non-responsibilities:
// - Fetch Accounting data.
// - Render placeholder financial figures.
// - Manage query loading state.
// -----------------------------------------------------------------------------

export default function AccountingLoading() {
  return (
    <main className="mx-auto w-full max-w-screen-2xl px-4 py-6 sm:px-6 lg:px-8">
      <AccountingLoadingState
        rows={6}
        label="Loading Accounting control center"
      />
    </main>
  );
}
