
import type {
  HTMLAttributes,
} from 'react';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Public ID
// -----------------------------------------------------------------------------

export interface SettlementPublicIdProps
  extends HTMLAttributes<HTMLElement> {
  readonly value: string;
}

export function SettlementPublicId({
  value,
  className,
  ...props
}: SettlementPublicIdProps) {
  return (
    <code
      {...props}
      title={value}
      className={[
        'font-mono',
        'text-xs',
        'text-[var(--foreground-secondary)]',
        'break-all',
        className,
      ].filter(Boolean).join(' ')}
    >
      {value}
    </code>
  );
}
