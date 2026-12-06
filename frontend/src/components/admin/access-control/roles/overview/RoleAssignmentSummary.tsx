
import { Card } from '@/components/ui';
import { formatNumber } from '@/foundation/formatters';

import { RoleAssignmentBadge } from '../shared';

export interface RoleAssignmentSummaryProps {
  readonly assignableCount: number;
  readonly nonAssignableCount: number;
}

export function RoleAssignmentSummary({
  assignableCount,
  nonAssignableCount,
}: RoleAssignmentSummaryProps) {
  const total = assignableCount + nonAssignableCount;

  return (
    <Card padding="md" className="space-y-5">
      <div>
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          Assignment eligibility
        </h3>
        <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
          Roles available for assignment
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <RoleAssignmentBadge canBeAssigned />

          <p className="text-2xl font-semibold tabular-nums text-[var(--foreground)]">
            {formatNumber(assignableCount)}
          </p>

          <p className="text-xs text-[var(--foreground-muted)]">
            {total > 0
              ? `${((assignableCount / total) * 100).toFixed(1)}% of roles`
              : '0.0% of roles'}
          </p>
        </div>

        <div className="space-y-2">
          <RoleAssignmentBadge canBeAssigned={false} />

          <p className="text-2xl font-semibold tabular-nums text-[var(--foreground)]">
            {formatNumber(nonAssignableCount)}
          </p>

          <p className="text-xs text-[var(--foreground-muted)]">
            {total > 0
              ? `${((nonAssignableCount / total) * 100).toFixed(1)}% of roles`
              : '0.0% of roles'}
          </p>
        </div>
      </div>
    </Card>
  );
}
