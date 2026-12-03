import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

export interface SessionSectionHeaderProps {
  readonly title: string;
  readonly description?: string;
  readonly actions?: ReactNode;
  readonly titleId?: string;
  readonly className?: string;
}

export function SessionSectionHeader({
  title,
  description,
  actions,
  titleId,
  className,
}: SessionSectionHeaderProps) {
  return (
    <div
      className={cn(
        'flex',
        'flex-col',
        'gap-3',
        'sm:flex-row',
        'sm:items-start',
        'sm:justify-between',
        className,
      )}
    >
      <div className="min-w-0">
        <h2
          id={titleId}
          className="text-base font-semibold text-[var(--foreground)] sm:text-lg"
        >
          {title}
        </h2>

        {description && (
          <p className="mt-1 max-w-2xl text-sm leading-5 text-[var(--foreground-muted)]">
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
  );
}