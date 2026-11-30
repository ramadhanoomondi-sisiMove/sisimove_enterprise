interface DisbursementDirectoryHeaderProps {
  readonly totalItems: number;
}

export function DisbursementDirectoryHeader({
  totalItems,
}: DisbursementDirectoryHeaderProps) {
  return (
    <header className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Financial disbursements
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          View and monitor outgoing financial disbursements.
        </p>
      </div>

      <p className="text-sm text-muted-foreground">
        {totalItems.toLocaleString()} {totalItems === 1 ? 'record' : 'records'}
      </p>
    </header>
  );
}