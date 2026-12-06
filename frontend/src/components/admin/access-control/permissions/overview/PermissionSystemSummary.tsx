import { cn } from '@/foundation/utils/cn';

import {
  PermissionSectionHeader,
} from '../layout';

export interface PermissionSystemSummaryProps {
  readonly systemCount: number;
  readonly customCount: number;
  readonly assignableCount: number;
  readonly notAssignableCount: number;
  readonly className?: string;
}

export function PermissionSystemSummary({
  systemCount,
  customCount,
  assignableCount,
  notAssignableCount,
  className,
}: PermissionSystemSummaryProps) {
  const rows = [
    {
      id: 'system',
      label: 'System permissions',
      count: systemCount,
    },
    {
      id: 'custom',
      label: 'Custom permissions',
      count: customCount,
    },
    {
      id: 'assignable',
      label: 'Assignable permissions',
      count: assignableCount,
    },
    {
      id: 'not-assignable',
      label: 'Not assignable',
      count: notAssignableCount,
    },
  ] as const;

  return (
    <section
      aria-label="Permission system summary"
      className={cn(
        'min-w-0 space-y-4 rounded-[var(--radius-lg)]',
        'border border-[var(--border-subtle)]',
        'bg-[var(--surface)] p-4',
        className,
      )}
    >
      <PermissionSectionHeader
        title="System summary"
        description="Permission ownership and assignment eligibility."
      />

      <div className="divide-y divide-[var(--border-subtle)]">
        {rows.map((row) => (
          <div
            key={row.id}
            className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
          >
            <span className="text-sm text-[var(--foreground-secondary)]">
              {row.label}
            </span>

            <span className="text-sm font-semibold tabular-nums text-[var(--foreground)]">
              {row.count.toLocaleString('en-KE')}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}