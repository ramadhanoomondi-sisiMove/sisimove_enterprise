
import type { ReactNode } from 'react';

import { Card } from '@/components/ui';
import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface AuthenticationPageToolbarProps {
  readonly children?: ReactNode;
  readonly title?: string;
  readonly description?: string;
  readonly leadingContent?: ReactNode;
  readonly trailingContent?: ReactNode;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AuthenticationPageToolbar({
  children,
  title,
  description,
  leadingContent,
  trailingContent,
  className,
}: AuthenticationPageToolbarProps) {
  const hasHeading = Boolean(title || description);

  return (
    <Card
      padding="sm"
      className={cn(
        'min-w-0 shadow-none',
        className,
      )}
    >
      <div className="flex min-w-0 flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          {hasHeading && (
            <div className="min-w-0 space-y-1">
              {title && (
                <h2 className="text-sm font-semibold text-[var(--foreground)]">
                  {title}
                </h2>
              )}

              {description && (
                <p className="text-sm leading-5 text-[var(--foreground-secondary)]">
                  {description}
                </p>
              )}
            </div>
          )}

          <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            {leadingContent}
            {children}
          </div>
        </div>

        {trailingContent && (
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {trailingContent}
          </div>
        )}
      </div>
    </Card>
  );
}

export default AuthenticationPageToolbar;
