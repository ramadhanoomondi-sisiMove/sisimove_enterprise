'use client';

import { Card } from '@/components/ui';

import {
  MessagingEmptyState,
} from '../shared';

// =============================================================================
// Props
// =============================================================================

export interface MessagingControlAlertsProps {
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function MessagingControlAlerts({
  className,
}: MessagingControlAlertsProps) {
  return (
    <Card
      className={className}
      header={
        <div>
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Control Alerts
          </h3>

          <p className="text-xs text-[var(--foreground-muted)]">
            Operational alerts requiring messaging administration review.
          </p>
        </div>
      }
    >
      <MessagingEmptyState
        title="No control alerts"
        description="No messaging alerts currently require administrator attention."
      />
    </Card>
  );
}

export default MessagingControlAlerts;