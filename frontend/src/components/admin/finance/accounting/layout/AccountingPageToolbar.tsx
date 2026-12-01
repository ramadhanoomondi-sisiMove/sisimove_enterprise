
import type { ReactNode } from 'react';

export interface AccountingPageToolbarProps {
  readonly filters?: ReactNode;
  readonly actions?: ReactNode;
  readonly leadingContent?: ReactNode;
  readonly trailingContent?: ReactNode;
  readonly className?: string;
}

export function AccountingPageToolbar({
  filters,
  actions,
  leadingContent,
  trailingContent,
  className,
}: AccountingPageToolbarProps) {
  return (
    <div
      className={[
        'flex flex-col gap-3',
        'rounded-[var(--radius-lg)]',
        'border border-[var(--border)]',
        'bg-[var(--surface)] p-3',
        'lg:flex-row lg:items-center lg:justify-between',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        {leadingContent}

        {filters && (
          <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            {filters}
          </div>
        )}
      </div>

      {(actions || trailingContent) && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {trailingContent}
          {actions}
        </div>
      )}
    </div>
  );
}
