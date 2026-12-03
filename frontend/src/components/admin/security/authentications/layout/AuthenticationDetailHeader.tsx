
import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface AuthenticationDetailHeaderProps {
  readonly title: string;
  readonly description?: string;
  readonly navigation?: ReactNode;
  readonly identifier?: ReactNode;
  readonly status?: ReactNode;
  readonly actions?: ReactNode;
  readonly supportingContent?: ReactNode;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AuthenticationDetailHeader({
  title,
  description,
  navigation,
  identifier,
  status,
  actions,
  supportingContent,
  className,
}: AuthenticationDetailHeaderProps) {
  return (
    <header
      className={cn(
        'flex min-w-0 flex-col gap-4',
        className,
      )}
    >
      {navigation && (
        <div className="min-w-0">
          {navigation}
        </div>
      )}

      <div className="flex min-w-0 flex-col justify-between gap-4 lg:flex-row lg:items-start">
        <div className="min-w-0 space-y-3">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            {status}
            {identifier}
          </div>

          <div className="min-w-0 space-y-2">
            <h1 className="break-words text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
              {title}
            </h1>

            {description && (
              <p className="max-w-3xl text-sm leading-6 text-[var(--foreground-secondary)]">
                {description}
              </p>
            )}
          </div>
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

export default AuthenticationDetailHeader;
