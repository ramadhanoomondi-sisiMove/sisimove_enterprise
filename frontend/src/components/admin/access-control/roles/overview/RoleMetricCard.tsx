
import { Card } from '@/components/ui';
import { cn } from '@/foundation/utils/cn';

export interface RoleMetricCardProps {
  readonly label: string;
  readonly value: number | string;
  readonly description?: string;
  readonly className?: string;
  readonly valueClassName?: string;
}

export function RoleMetricCard({
  label,
  value,
  description,
  className,
  valueClassName,
}: RoleMetricCardProps) {
  return (
    <Card
      padding="md"
      className={cn('min-w-0 space-y-2', className)}
    >
      <p className="text-sm font-medium text-[var(--foreground-secondary)]">
        {label}
      </p>

      <p
        className={cn(
          'text-2xl font-semibold tabular-nums text-[var(--foreground)]',
          valueClassName,
        )}
      >
        {value}
      </p>

      {description && (
        <p className="text-xs text-[var(--foreground-muted)]">
          {description}
        </p>
      )}
    </Card>
  );
}
