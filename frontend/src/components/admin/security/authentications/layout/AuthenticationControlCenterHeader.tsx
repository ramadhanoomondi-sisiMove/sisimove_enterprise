
import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface AuthenticationControlCenterHeaderProps {
  readonly title: string;
  readonly description?: string;
  readonly eyebrow?: string;
  readonly actions?: ReactNode;
  readonly supportingContent?: ReactNode;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AuthenticationControlCenterHeader({
  title,
  description,
  eyebrow,
  actions,
  supportingContent,
  className,
}: AuthenticationControlCenterHeaderProps) {
  return (
    <header
      className={cn(
        'flex min-w-0 flex-col gap-4',
        className,
      )}
    >
      <div className="flex min-w-0 flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="min-w-0 space-y-2">
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground-muted)]">
              {eyebrow}
            </p>
          )}

          <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
            {title}
          </h1>

          {description && (
            <p className="max-w-3xl text-sm leading-6 text-[var(--foreground-secondary)] sm:text-base">
              {description}
            </p>
          )}
        </div>

        {actions && (
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {actions}
          </div>
        )}
      </div>

      {supportingContent && (
        <div className="min-w-0">
          {supportingContent}
        </div>
      )}
    </header>
  );
}

export default AuthenticationControlCenterHeader;
