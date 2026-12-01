export interface AccountingFinancialPositionProps {
  readonly className?: string;
}

export function AccountingFinancialPosition({
  className = '',
}: AccountingFinancialPositionProps) {
  return (
    <section
      className={[
        'rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5',
        className,
      ].join(' ')}
      aria-labelledby="accounting-financial-position-title"
    >
      <div>
        <h2
          id="accounting-financial-position-title"
          className="text-base font-semibold text-[var(--foreground)]"
        >
          Financial position
        </h2>

        <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
          Assets, liabilities and equity
        </p>
      </div>

      <div className="mt-5 rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--background-subtle)] p-5">
        <p className="text-sm font-medium text-[var(--foreground)]">
          Trial balance data unavailable
        </p>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          The current overview query does not provide a trial balance or
          financial position report. These figures will appear when a
          confirmed reporting data source is connected.
        </p>
      </div>
    </section>
  );
}