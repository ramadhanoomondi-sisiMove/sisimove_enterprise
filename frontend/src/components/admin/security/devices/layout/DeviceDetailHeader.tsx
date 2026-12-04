import Link from 'next/link';
import type {
  ReactNode,
} from 'react';

import { cn } from '@/foundation/utils/cn';

export interface DeviceDetailHeaderProps {
  readonly title: string;
  readonly description?: string;
  readonly backHref?: string;
  readonly backLabel?: string;
  readonly leadingContent?: ReactNode;
  readonly statusContent?: ReactNode;
  readonly actions?: ReactNode;
  readonly metadata?: ReactNode;
  readonly className?: string;
}

export function DeviceDetailHeader({
  title,
  description,
  backHref,
  backLabel = 'Back to devices',
  leadingContent,
  statusContent,
  actions,
  metadata,
  className,
}: DeviceDetailHeaderProps) {
  return (
    <header
      className={cn(
        'space-y-5',
        'border-b',
        'border-[var(--border-subtle)]',
        'pb-6',
        className,
      )}
    >
      {backHref && (
        <Link
          href={backHref}
          className={cn(
            'inline-flex',
            'items-center',
            'gap-2',
            'text-sm',
            'font-medium',
            'text-[var(--foreground-muted)]',
            'transition-colors',
            'hover:text-[var(--foreground)]',
            'focus-visible:outline-2',
            'focus-visible:outline-[var(--brand)]',
            'focus-visible:outline-offset-2',
          )}
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="h-4 w-4"
          >
            <path d="M16 10H4M10 4l-6 6 6 6" />
          </svg>

          <span>{backLabel}</span>
        </Link>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          {leadingContent && (
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--background-muted)]">
              {leadingContent}
            </div>
          )}

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-semibold tracking-tight text-[var(--foreground)] sm:text-2xl">
                {title}
              </h1>

              {statusContent}
            </div>

            {description && (
              <p className="mt-2 text-sm leading-6 text-[var(--foreground-muted)]">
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