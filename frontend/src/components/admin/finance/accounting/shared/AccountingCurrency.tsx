
export interface AccountingCurrencyProps {
  readonly currency: string;
  readonly showCode?: boolean;
  readonly className?: string;
}

function getCurrencyName(currency: string): string | undefined {
  try {
    return new Intl.DisplayNames(['en-KE'], {
      type: 'currency',
    }).of(currency);
  } catch {
    return undefined;
  }
}

export function AccountingCurrency({
  currency,
  showCode = true,
  className,
}: AccountingCurrencyProps) {
  const normalizedCurrency = currency.trim().toUpperCase();
  const currencyName = getCurrencyName(normalizedCurrency);

  return (
    <span
      className={[
        'inline-flex items-center gap-1.5',
        'text-sm text-[var(--foreground-secondary)]',
        className,
      ].filter(Boolean).join(' ')}
      title={currencyName}
    >
      {showCode ? (
        <span className="font-medium">{normalizedCurrency}</span>
      ) : (
        <span>{currencyName ?? normalizedCurrency}</span>
      )}
    </span>
  );
}
