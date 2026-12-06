
// =============================================================================
// sisiMove Admin — Recovery Identity Reference
// =============================================================================
//
// Displays the public Identity reference associated with a Recovery.
//
// This is a reference only. It does not establish authorization or ownership.
//
// =============================================================================

import type {
  HTMLAttributes,
} from 'react';

// =============================================================================
// Props
// =============================================================================

export interface RecoveryIdentityReferenceProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  readonly identityPublicId: string;
  readonly truncate?: boolean;
}

// =============================================================================
// Component
// =============================================================================

export function RecoveryIdentityReference({
  identityPublicId,
  truncate = true,
  className,
  ...props
}: RecoveryIdentityReferenceProps) {
  const value = identityPublicId.trim();

  return (
    <span
      {...props}
      title={value || undefined}
      className={[
        'inline-flex',
        'min-w-0',
        'max-w-full',
        'font-mono',
        'text-xs',
        'text-[var(--foreground-muted)]',
        truncate ? 'truncate' : 'break-all',
        className,
      ].filter(Boolean).join(' ')}
    >
      {value || '—'}
    </span>
  );
}
