
import { Card } from '@/components/ui';
import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface AuthenticationFailureSummaryProps {
  readonly authenticationFailureCount: number;
  readonly description?: string;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AuthenticationFailureSummary({
  authenticationFailureCount,
  description = 'Recorded authentication failures represented in the supplied overview data.',
  className,
}: AuthenticationFailureSummaryProps) {
  return (
    <Card
      padding="md"
      className={cn('min-w-0 shadow-none', className)}
    >
      <div className="space-y-1">
        <h3 className="text-base font-semibold text-[var(--foreground)]">
          Authentication failures
        </h3>

        <p className="text-sm leading-5 text-[var(--foreground-secondary)]">
          {description}
        </p>
      </div>

      <div className="mt-5">
        <p className="text-3xl font-semibold tabular-nums tracking-tight text-[var(--foreground)]">
          {authenticationFailureCount.toLocaleString('en-KE')}
        </p>

        <p className="mt-2 text-xs text-[var(--foreground-muted)]">
          Recorded failure count
        </p>
      </div>
    </Card>
  );
}

export default AuthenticationFailureSummary;
