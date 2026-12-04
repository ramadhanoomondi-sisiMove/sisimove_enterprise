import type {
  ReactNode,
} from 'react';

import { cn } from '@/foundation/utils/cn';

export interface DeviceControlCenterHeaderProps {
  readonly eyebrow?: string;
  readonly title?: string;
  readonly description?: string;
  readonly leadingContent?: ReactNode;
  readonly actions?: ReactNode;
  readonly metadata?: ReactNode;
  readonly className?: string;
}

export function DeviceControlCenterHeader({
  eyebrow = 'SECURITY',
  title = 'Device Control Center',
  description = 'View and manage devices associated with your identity.',
  leadingContent,
  actions,
  metadata,
  className,
}: DeviceControlCenterHeaderProps) {
  return (
    <header
      className={cn(
        'flex',
        'flex-col',
        'gap-5',
        'border-b',
        'border-[var(--border-subtle)]',
        'pb-6',
        className,
      )}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          {leadingContent && (
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--brand-soft)] text-[var(--brand)]">
              {leadingContent}
            </div>
          )}

          <div className="min-w-0">
            {eyebrow && (
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[var(--foreground-muted)]">
                {eyebrow}
              </p>
            )}

            <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
              {title}
            </h1>

            {description && (
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--foreground-muted)]">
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

      {metadata && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {metadata}
        </div>
      )}
    </header>
  );
}