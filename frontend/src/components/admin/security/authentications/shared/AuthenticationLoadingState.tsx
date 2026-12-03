
// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Loading State
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Indicate Authentication data is loading.
// - Reuse the shared design-system Spinner.
// - Provide accessible loading feedback.
//
// -----------------------------------------------------------------------------

import {
  Spinner,
} from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface AuthenticationLoadingStateProps {
  readonly label?: string;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AuthenticationLoadingState({
  label = 'Loading Authentication...',
  className,
}: AuthenticationLoadingStateProps) {
  return (
    <div
      className={[
        'flex',
        'min-h-32',
        'w-full',
        'items-center',
        'justify-center',
        'gap-3',
        'text-sm',
        'text-[var(--foreground-muted)]',
        className,
      ].filter(Boolean).join(' ')}
      aria-live="polite"
    >
      <Spinner size="md" label={label} />

      <span>{label}</span>
    </div>
  );
}
