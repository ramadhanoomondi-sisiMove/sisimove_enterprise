import { Badge, Button } from '@/components/ui';

import type { AdminAccountingPeriod } from '@/features/admin/finance/accounting/models';

export interface AccountingPeriodLifecyclePanelProps {
  readonly period: AdminAccountingPeriod;
  readonly onClose: () => void;
  readonly actionsDisabled?: boolean;
}

export function AccountingPeriodLifecyclePanel({
  period,
  onClose,
  actionsDisabled = false,
}: AccountingPeriodLifecyclePanelProps) {
  return (
    <section className="space-y-4 rounded-lg border p-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-semibold">Lifecycle</h3>

      <Badge variant={period.isOpen ? 'success' : 'default'}>
  {period.status}
</Badge>
      </div>

      <div className="space-y-1 text-sm">
        <p className="text-muted-foreground">
          {period.canAcceptJournals
            ? 'This period can accept journal postings.'
            : 'This period cannot currently accept journal postings.'}
        </p>

        <p className="text-muted-foreground">
          {period.canBeModified
            ? 'This period can be modified.'
            : 'This period cannot be modified.'}
        </p>
      </div>

      {period.canBeClosed ? (
                    <Button
                type="button"
                variant="danger"
                disabled={actionsDisabled}
                onClick={onClose}
                >
                Close period
                </Button>
      ) : null}
    </section>
  );
}