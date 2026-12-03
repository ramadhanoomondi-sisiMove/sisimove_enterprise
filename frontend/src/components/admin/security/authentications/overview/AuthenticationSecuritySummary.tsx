
import { Card } from '@/components/ui';
import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface AuthenticationSecuritySummaryProps {
  readonly lockedAuthenticationCount: number;
  readonly passwordChangeRequiredCount: number;
  readonly totalAuthentications?: number;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AuthenticationSecuritySummary({
  lockedAuthenticationCount,
  passwordChangeRequiredCount,
  totalAuthentications,
  className,
}: AuthenticationSecuritySummaryProps) {
  return (
    <Card
      padding="md"
      className={cn('min-w-0 shadow-none', className)}
    >
      <div className="mb-5 space-y-1">
        <h3 className="text-base font-semibold text-[var(--foreground)]">
          Security summary
        </h3>

        <p className="text-sm leading-5 text-[var(--foreground-secondary)]">
          Current account security conditions.
        </p>
      </div>

      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="min-w-0 rounded-lg border border-[var(--border)] p-4">
          <dt className="text-sm text-[var(--foreground-secondary)]">
            Locked authentications
          </dt>

          <dd className="mt-2 text-2xl font-semibold tabular-nums text-[var(--foreground)]">
            {lockedAuthenticationCount.toLocaleString('en-KE')}
          </dd>

          <p className="mt-1 text-xs text-[var(--foreground-muted)]">
            Accounts currently in LOCKED status
          </p>
        </div>

        <div className="min-w-0 rounded-lg border border-[var(--border)] p-4">
          <dt className="text-sm text-[var(--foreground-secondary)]">
            Password change required
          </dt>

          <dd className="mt-2 text-2xl font-semibold tabular-nums text-[var(--foreground)]">
            {passwordChangeRequiredCount.toLocaleString('en-KE')}
          </dd>

          <p className="mt-1 text-xs text-[var(--foreground-muted)]">
            Accounts requiring a password change
          </p>
        </div>
      </dl>

      {typeof totalAuthentications === 'number' && (
        <p className="mt-4 text-xs text-[var(--foreground-muted)]">
          Based on {totalAuthentications.toLocaleString('en-KE')} authentication records.
        </p>
      )}
    </Card>
  );
}

export default AuthenticationSecuritySummary;
