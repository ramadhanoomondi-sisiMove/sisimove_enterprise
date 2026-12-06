
// =============================================================================
// sisiMove Admin — Recovery Public ID
// =============================================================================
//
// Displays the public Recovery identifier.
//
// Security:
// - Displays only the public identifier.
// - Never displays internal persistence IDs.
// - Never displays recovery token material.
//
// =============================================================================

import type {
  HTMLAttributes,
} from 'react';

// =============================================================================
// Props
// =============================================================================

export interface RecoveryPublicIdProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  readonly publicId: string;
  readonly truncate?: boolean;
}

// =============================================================================
// Component
// =============================================================================

export function RecoveryPublicId({
  publicId,
  truncate = true,
  className,
  ...props
}: RecoveryPublicIdProps) {
  const value = publicId.trim();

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
        'font-medium',
        'text-[var(--foreground-secondary)]',
        truncate ? 'truncate' : 'break-all',
        className,
      ].filter(Boolean).join(' ')}
    >
      {value || '—'}
    </span>
  );
}
