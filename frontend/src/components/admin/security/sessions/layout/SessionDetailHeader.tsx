import Link from 'next/link';
import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

export interface SessionDetailHeaderProps {
  readonly title: string;
  readonly description?: string;
  readonly backHref?: string;
  readonly backLabel?: string;
  readonly actions?: ReactNode;
  readonly metadata?: ReactNode;
  readonly className?: string;
}

export function SessionDetailHeader({
  title,
  description,
  backHref = '/admin/security/sessions',
  backLabel = 'Back to sessions',
  actions,
  metadata,
  className,
}: SessionDetailHeaderProps) {
  return (
    <header
      className={cn(
        'border-b',
        'border-[var(--border-subtle)]',
        'pb-6',
        className,
      )}
    >
      <Link
        href={backHref}
        className={cn(
          'mb-5',
          'inline-flex',
          'min-h-9',
          'items-center',
          'gap-2',
          'rounded-[var(--radius-md)]',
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
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          className="h-4 w-4"
        >
          <path
            d="M12.5 4.5L7 10l5.5 5.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {backLabel}
      </Link>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
            {title}
          </h1>

          {description && (
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--foreground-muted)] sm:text-base">
              {description}
            </p>
          )}

          {metadata && (
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              {metadata}
            </div>
          )}
        </div>

        {actions && (
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {actions}
          </div>
        )}
      </div>
    </header>
  );
}