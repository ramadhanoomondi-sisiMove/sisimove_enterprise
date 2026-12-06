
import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface RecoveryControlCenterHeaderProps {
  readonly title?: string;
  readonly description?: string;
  readonly eyebrow?: string;
  readonly leadingContent?: ReactNode;
  readonly actions?: ReactNode;
  readonly metadata?: ReactNode;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function RecoveryControlCenterHeader({
  title = 'Recovery control center',
  description = 'Monitor and manage account recovery activity.',
  eyebrow = 'Security management',
  leadingContent,
  actions,
  metadata,
  className,
}: RecoveryControlCenterHeaderProps) {
  return (
    <header
      className={cn(
        'flex min-w-0 flex-col gap-4',
        'sm:flex-row sm:items-start sm:justify-between',
        className,
      )}
    >
      <div className="flex min-w-0 items-start gap-3">
        {leadingContent && (
          <div
            aria-hidden="true"
            className={cn(
              'flex h-11 w-11 shrink-0 items-center justify-center',
              'rounded-[var(--radius-lg)]',
              'bg-[var(--brand-soft)]',
              'text-[var(--brand)]',
            )}
          >
            {leadingContent}
          </div>
        )}

        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
            {eyebrow}
          </p>

          <h1 className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)] sm:text-2xl">
            {title}
          </h1>

          {description && (
            <p className="mt-1 max-w-2xl text-sm leading-6 text-[var(--foreground-muted)]">
              {description}
            </p>
          )}

          {metadata && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {metadata}
            </div>
          )}
        </div>
      </div>

      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
          {actions}
        </div>
      )}
    </header>
  );
}
