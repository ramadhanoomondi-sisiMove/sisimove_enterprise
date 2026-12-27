
/**
 * -----------------------------------------------------------------------------
 * sisiMove — Journey Public ID
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Display a Journey's public identifier consistently.
 * - Preserve the exact identifier supplied by the domain model.
 * - Provide readable, compact identifier styling.
 *
 * Architecture:
 * - Presentation only.
 * - No API, hook, or domain-state dependencies.
 * - Does not modify or truncate the identifier.
 *
 * -----------------------------------------------------------------------------
 */

import type {
  HTMLAttributes,
} from 'react';

// =============================================================================
// Types
// =============================================================================

export interface JourneyPublicIdProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /**
   * Public identifier assigned to the Journey.
   */
  readonly publicId: string;
}

// =============================================================================
// Component
// =============================================================================

export function JourneyPublicId({
  publicId,
  className,
  ...props
}: JourneyPublicIdProps) {
  return (
    <span
      {...props}
      className={[
        'inline-flex',
        'max-w-full',
        'items-center',
        'rounded-[var(--radius-sm)]',
        'border',
        'border-[var(--border-subtle)]',
        'bg-[var(--background-subtle)]',
        'px-2',
        'py-1',
        'font-mono',
        'text-xs',
        'leading-5',
        'text-[var(--foreground-secondary)]',
        'break-all',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      title={publicId}
      aria-label={`Journey public ID: ${publicId}`}
    >
      {publicId}
    </span>
  );
}
