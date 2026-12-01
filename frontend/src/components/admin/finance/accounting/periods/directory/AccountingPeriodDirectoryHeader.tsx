import { Button } from '@/components/ui';

export interface AccountingPeriodDirectoryHeaderProps {
  readonly totalPeriods: number;
  readonly onCreatePeriod: () => void;
}

export function AccountingPeriodDirectoryHeader({
  totalPeriods,
  onCreatePeriod,
}: AccountingPeriodDirectoryHeaderProps) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold">Accounting periods</h2>
        <p className="text-sm text-muted-foreground">
          Manage financial periods and their posting availability.
        </p>
        <p className="text-xs text-muted-foreground">
          {totalPeriods} {totalPeriods === 1 ? 'period' : 'periods'}
        </p>
      </div>

      <Button onClick={onCreatePeriod}>
        Create period
      </Button>
    </div>
  );
}