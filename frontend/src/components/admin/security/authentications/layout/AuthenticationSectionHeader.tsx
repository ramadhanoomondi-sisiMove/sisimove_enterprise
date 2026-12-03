
import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface AuthenticationSectionHeaderProps {
  readonly title: string;
  readonly description?: string;
  readonly actions?: ReactNode;
  readonly supportingContent?: ReactNode;
  readonly titleId?: string;
  readonly headingLevel?: 2 | 3 | 4;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AuthenticationSectionHeader({
  title,
  description,
  actions,
  supportingContent,
  titleId,
  headingLevel = 2,
  className,
}: AuthenticationSectionHeaderProps) {
  const headingClassName =
    'text-base font-semibold text-[var(--foreground)]';

  const heading = (() => {
    switch (headingLevel) {
      case 3:
        return (
          <h3 id={titleId} className={headingClassName}>
            {title}
          </h3>
        );

      case 4:
        return (
          <h4 id={titleId} className={headingClassName}>
            {title}
          </h4>
        );

      default:
        return (
          <h2 id={titleId} className={headingClassName}>
            {title}
          </h2>
        );
    }
  })();

  return (
    <div
      className={cn(
        'flex min-w-0 flex-col justify-between gap-3',
        'sm:flex-row sm:items-start',
        className,
      )}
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

export default AuthenticationSectionHeader;
