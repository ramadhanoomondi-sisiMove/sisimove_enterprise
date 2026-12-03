
// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Public ID
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present an Authentication public identifier.
// - Preserve the complete identifier for inspection.
// - Keep identifiers visually distinct from ordinary text.
//
// -----------------------------------------------------------------------------

import type {
  HTMLAttributes,
} from 'react';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface AuthenticationPublicIdProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  readonly publicId: string;
  readonly truncate?: boolean;
}

// =============================================================================
// Component
// =============================================================================

export function AuthenticationPublicId({
  publicId,
  truncate = true,
  className,
  ...props
}: AuthenticationPublicIdProps) {
  const normalizedPublicId = publicId.trim();

  if (!normalizedPublicId) {
    return (
      <span className="text-[var(--foreground-muted)]">
        —
      </span>
    );
  }

  return (
    <code
      {...props}
      title={normalizedPublicId}
      className={cn(
        'font-mono',
        'text-xs',
        'text-[var(--foreground-secondary)]',
        truncate && 'inline-block max-w-48 truncate align-middle',
        className,
      )}
    >
      {normalizedPublicId}
    </code>
  );
}
