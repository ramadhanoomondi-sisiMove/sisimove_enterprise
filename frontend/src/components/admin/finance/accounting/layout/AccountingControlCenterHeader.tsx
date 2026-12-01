
import type { ReactNode } from 'react';

export interface AccountingControlCenterHeaderProps {
  readonly eyebrow?: string;
  readonly title: string;
  readonly description?: string;
  readonly actions?: ReactNode;
  readonly supportingContent?: ReactNode;
  readonly className?: string;
}

export function AccountingControlCenterHeader({
  eyebrow = 'Accounting',
  title,
  description,
  actions,
  supportingContent,
  className,
}: AccountingControlCenterHeaderProps) {
  return (
    <header
      className={[
        'flex flex-col gap-5',
        'border-b border-[var(--border-subtle)] pb-6',
        'lg:flex-row lg:items-start lg:justify-between',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div className="min-w-0 space-y-2">
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground-muted)]">
            {eyebrow}
          </p>
        )}

        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
          {title}
        </h1>

        {description && (
          <p className="max-w-3xl text-sm leading-6 text-[var(--foreground-secondary)]">
            {description}
          </p>
        )}

        {supportingContent && (
          <div className="pt-1">
            {supportingContent}
          </div>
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
