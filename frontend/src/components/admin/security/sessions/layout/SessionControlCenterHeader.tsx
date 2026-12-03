import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

export interface SessionControlCenterHeaderProps {
  readonly title?: string;
  readonly description?: string;
  readonly eyebrow?: string;
  readonly actions?: ReactNode;
  readonly className?: string;
}

export function SessionControlCenterHeader({
  title = 'Session Control Center',
  description = 'Monitor and manage authenticated sessions across the platform.',
  eyebrow = 'Security Management',
  actions,
  className,
}: SessionControlCenterHeaderProps) {
  return (
    <header
      className={cn(
        'flex',
        'flex-col',
        'gap-5',
        'border-b',
        'border-[var(--border-subtle)]',
        'pb-6',
        'sm:flex-row',
        'sm:items-start',
        'sm:justify-between',
        'sm:gap-8',
        className,
      )}
    >
      <div className="min-w-0 flex-1">
        {eyebrow && (
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--brand)]">
            {eyebrow}
          </p>
        )}

        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
          {title}
        </h1>

        {description && (
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--foreground-muted)] sm:text-base">
            {description}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </header>
  );
}