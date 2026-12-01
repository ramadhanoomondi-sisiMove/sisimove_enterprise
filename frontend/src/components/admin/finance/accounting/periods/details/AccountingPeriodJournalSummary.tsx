export interface AccountingPeriodJournalSummaryProps {
  readonly journalCount: number;
  readonly description?: string;
}

export function AccountingPeriodJournalSummary({
  journalCount,
  description = 'Journals associated with this accounting period.',
}: AccountingPeriodJournalSummaryProps) {
  return (
    <section className="space-y-3 rounded-lg border p-5">
      <h3 className="font-semibold">Journal summary</h3>

      <div>
        <p className="text-xs text-muted-foreground">Journal count</p>
        <p className="text-2xl font-semibold tabular-nums">
          {journalCount}
        </p>
      </div>

      <p className="text-sm text-muted-foreground">{description}</p>
    </section>
  );
}