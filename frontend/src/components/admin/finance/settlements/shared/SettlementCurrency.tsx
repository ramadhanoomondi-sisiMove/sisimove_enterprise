
import type {
  HTMLAttributes,
} from 'react';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Currency
// -----------------------------------------------------------------------------

export interface SettlementCurrencyProps
  extends HTMLAttributes<HTMLSpanElement> {
  readonly currency: string;
}

export function SettlementCurrency({
  currency,
  className,
  ...props
}: SettlementCurrencyProps) {
  return (
    <span
      {...props}
      className={[
        'font-mono',
        'text-xs',
        'font-medium',
        'text-[var(--foreground-secondary)]',
        className,
      ].filter(Boolean).join(' ')}
    >
      {currency}
    </span>
  );
}
