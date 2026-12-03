
// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Failure Count
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display the recorded failed Authentication count.
// - Provide accessible count wording.
// - Avoid interpreting failures as a locked lifecycle status.
//
// -----------------------------------------------------------------------------

import { Badge } from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface AuthenticationFailureCountProps {
  readonly count: number;
}

// =============================================================================
// Component
// =============================================================================

export function AuthenticationFailureCount({
  count,
}: AuthenticationFailureCountProps) {
  if (!Number.isSafeInteger(count) || count < 0) {
    return (
      <span className="text-[var(--foreground-muted)]">
        —
      </span>
    );
  }

  return (
    <Badge
      variant={count > 0 ? 'warning' : 'default'}
      size="sm"
      aria-label={`${count} failed authentication ${count === 1 ? 'attempt' : 'attempts'}`}
    >
      {count}
    </Badge>
  );
}
