
import type { ReactNode } from 'react';

export interface AccountingSectionHeaderProps {
  readonly title: string;
  readonly description?: string;
  readonly actions?: ReactNode;
  readonly supportingContent?: ReactNode;
  readonly className?: string;
  readonly headingLevel?: 2 | 3 | 4;
}

export function AccountingSectionHeader({
  title,
  description,
  actions,
  supportingContent,
  className,
  headingLevel = 2,
}: AccountingSectionHeaderProps) {
  const headingClassName =
    'text-base font-semibold text-[var(--foreground)]';

  const heading = (() => {
    switch (headingLevel) {
      case 3:
        return <h3 className={headingClassName}>{title}</h3>;
      case 4:
        return <h4 className={headingClassName}>{title}</h4>;
      default:
        return <h2 className={headingClassName}>{title}</h2>;
    }
  })();

  return (
    <div
      className={[
        'flex flex-col gap-3',
        'sm:flex-row sm:items-start sm:justify-between',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div className="min-w-0 space-y-1">
        {heading}

        {description && (
          <p className="text-sm leading-5 text-[var(--foreground-secondary)]">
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
    </div>
  );
}
