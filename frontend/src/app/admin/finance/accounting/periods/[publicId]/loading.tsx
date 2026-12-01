import { AccountingLoadingState } from '@/components/admin/finance/accounting/shared';

export default function AdminAccountingPeriodDetailsLoading() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6">
      <AccountingLoadingState
        rows={6}
        label="Loading accounting period details..."
      />
    </main>
  );
}