
import type { ReactNode } from 'react';

interface IdentitySectionHeaderProps {
  readonly title: string;
  readonly description?: string;
  readonly actions?: ReactNode;
  readonly metadata?: ReactNode;
  readonly level?: 2 | 3;
}

export function IdentitySectionHeader({
  title,
  description,
  actions,
  metadata,
  level = 2,
}: IdentitySectionHeaderProps) {
  const Heading = level === 2 ? 'h2' : 'h3';

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <Heading className="text-base font-semibold text-[var(--foreground)]">
          {title}
        </Heading>

        {description && (
          <p className="mt-1 text-sm leading-5 text-[var(--foreground-muted)]">
            {description}
          </p>
        )}

        {metadata && (
          <div className="mt-2 flex flex-wrap items-center gap-2">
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
  );
}

export default IdentitySectionHeader;
