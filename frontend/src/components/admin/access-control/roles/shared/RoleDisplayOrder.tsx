import { formatNumber } from '@/foundation';

export interface RoleDisplayOrderProps {
  readonly displayOrder: number;
  readonly className?: string;
}

export function RoleDisplayOrder({
  displayOrder,
  className,
}: RoleDisplayOrderProps) {
  return (
    <span
      className={[
        'inline-flex',
        'tabular-nums',
        'text-sm',
        'font-medium',
        'text-[var(--foreground-secondary)]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {formatNumber(displayOrder)}
    </span>
  );
}