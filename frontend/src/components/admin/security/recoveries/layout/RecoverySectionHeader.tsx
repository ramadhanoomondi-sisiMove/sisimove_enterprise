
import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface RecoverySectionHeaderProps {
  readonly title: string;
  readonly description?: string;
  readonly actions?: ReactNode;
  readonly trailingContent?: ReactNode;
  readonly className?: string;
  readonly headingLevel?: 2 | 3 | 4;
}

// =============================================================================
// Component
// =============================================================================

export function RecoverySectionHeader({
  title,
  description,
  actions,
  trailingContent,
  className,
  headingLevel = 2,
}: RecoverySectionHeaderProps) {
  const Heading = `h${headingLevel}` as const;

  return (
    <div
      className={cn(
        'flex min-w-0 flex-col gap-3',
        'sm:flex-row sm:items-start sm:justify-between',
        className,
      )}
    >
      <div className="min-w-0">
        <Heading className="text-base font-semibold text-[var(--foreground)]">
          {title}
        </Heading>

        {description && (
          <p className="mt-1 text-sm leading-5 text-[var(--foreground-muted)]">
            {description}
          </p>
        )}
      </div>

      {(actions || trailingContent) && (
        <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
          {trailingContent}
          {actions}
        </div>
      )}
    </div>
  );
}
