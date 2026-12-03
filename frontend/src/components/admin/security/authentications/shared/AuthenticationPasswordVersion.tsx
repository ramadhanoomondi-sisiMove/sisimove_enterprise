
// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Password Version
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display the Authentication password version.
// - Keep password version presentation consistent.
// - Avoid exposing password credentials or hashes.
//
// -----------------------------------------------------------------------------

import { Badge } from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface AuthenticationPasswordVersionProps {
  readonly version: number;
}

// =============================================================================
// Component
// =============================================================================

export function AuthenticationPasswordVersion({
  version,
}: AuthenticationPasswordVersionProps) {
  if (!Number.isSafeInteger(version) || version < 0) {
    return (
      <span className="text-[var(--foreground-muted)]">
        —
      </span>
    );
  }

  return (
    <Badge variant="outline" size="sm">
      v{version}
    </Badge>
  );
}
