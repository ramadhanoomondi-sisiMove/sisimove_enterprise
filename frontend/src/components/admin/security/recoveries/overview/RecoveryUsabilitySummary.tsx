
import { Badge, Card } from '@/components/ui';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface RecoveryUsabilitySummaryProps {
  readonly usableCount: number;
  readonly notUsableCount: number;
  readonly unknownCount: number;
  readonly className?: string;
}

// =============================================================================
// Helpers
// =============================================================================

function formatCount(value: number): string {
  return new Intl.NumberFormat('en-KE').format(value);
}

// =============================================================================
// Component
// =============================================================================

export function RecoveryUsabilitySummary({
  usableCount,
  notUsableCount,
  unknownCount,
  className,
}: RecoveryUsabilitySummaryProps) {
  const items = [
    {
      id: 'usable',
      label: 'Usable',
      count: usableCount,
      variant: 'success' as const,
      description: 'Backend reports usable.',
    },
    {
      id: 'not-usable',
      label: 'Not usable',
      count: notUsableCount,
      variant: 'default' as const,
      description: 'Backend reports not usable.',
    },
    {
      id: 'unknown',
      label: 'Unknown',
      count: unknownCount,
      variant: 'warning' as const,
      description: 'Usability is not classified.',
    },
  ];

  return (
    <Card
      variant="default"
      padding="lg"
      className={cn('min-w-0', className)}
    >
      <h3 className="text-base font-semibold text-[var(--foreground)]">
        Recovery usability
      </h3>

      <p className="mt-1 text-sm text-[var(--foreground-muted)]">
        Usability classification supplied by the recovery service.
      </p>

      <div className="mt-5 space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <Badge variant={item.variant} size="sm">
                {item.label}
              </Badge>

              <p className="mt-1 text-xs text-[var(--foreground-muted)]">
                {item.description}
              </p>
            </div>

            <span className="shrink-0 text-lg font-semibold tabular-nums text-[var(--foreground)]">
              {formatCount(item.count)}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}
