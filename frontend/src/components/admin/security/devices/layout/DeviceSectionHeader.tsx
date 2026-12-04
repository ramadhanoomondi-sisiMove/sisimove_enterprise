import type {
  ReactNode,
} from 'react';

import { cn } from '@/foundation/utils/cn';

export interface DeviceSectionHeaderProps {
  readonly title: string;
  readonly description?: string;
  readonly leadingContent?: ReactNode;
  readonly trailingContent?: ReactNode;
  readonly className?: string;
  readonly titleId?: string;
}

export function DeviceSectionHeader({
  title,
  description,
  leadingContent,
  trailingContent,
  className,
  titleId,
}: DeviceSectionHeaderProps) {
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
      <div className="flex min-w-0 items-start gap-3">
        {leadingContent && (
          <div className="mt-0.5 shrink-0 text-[var(--foreground-muted)]">
            {leadingContent}
          </div>
        )}

        <div className="min-w-0">
          <h2
            id={titleId}
            className="text-base font-semibold text-[var(--foreground)]"
          >
            {title}
          </h2>

          {description && (
            <p className="mt-1 text-sm leading-5 text-[var(--foreground-muted)]">
              {description}
            </p>
          )}
        </div>
      </div>

      {trailingContent && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {trailingContent}
        </div>
      )}
    </div>
  );
}