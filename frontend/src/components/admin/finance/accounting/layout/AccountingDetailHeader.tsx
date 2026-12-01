
import type { ReactNode } from 'react';
import Link from 'next/link';

export interface AccountingDetailHeaderProps {
  readonly title: string;
  readonly description?: string;
  readonly publicId?: string;
  readonly status?: ReactNode;
  readonly metadata?: ReactNode;
  readonly actions?: ReactNode;
  readonly backHref?: string;
  readonly backLabel?: string;
  readonly className?: string;
}

export function AccountingDetailHeader({
  title,
  description,
  publicId,
  status,
  metadata,
  actions,
  backHref,
  backLabel = 'Back',
  className,
}: AccountingDetailHeaderProps) {
  return (
    <header
      className={[
        'space-y-5',
        'border-b border-[var(--border-subtle)] pb-6',
        className,
      ].filter(Boolean).join(' ')}
    >
      {backHref && (
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--foreground-secondary)] transition-colors hover:text-[var(--foreground)] focus-visible:rounded-sm"
        >
          <span aria-hidden="true">←</span>
          {backLabel}
        </Link>
      )}

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
              {title}
            </h1>

            {status}
          </div>

          {description && (
            <p className="max-w-3xl text-sm leading-6 text-[var(--foreground-secondary)]">
              {description}
            </p>
          )}

          {publicId && (
            <p className="break-all font-mono text-xs text-[var(--foreground-muted)]">
              {publicId}
            </p>
          )}

          {metadata && (
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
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
