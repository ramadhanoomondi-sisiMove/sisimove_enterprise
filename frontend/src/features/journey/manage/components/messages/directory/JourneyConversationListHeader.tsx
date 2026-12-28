
import type { HTMLAttributes, ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

export interface JourneyConversationListHeaderProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  readonly title?: string;
  readonly description?: string;
  readonly conversationCount?: number;
  readonly actions?: ReactNode;
}

export function JourneyConversationListHeader({
  title = 'Messages',
  description = 'Manage conversations related to your journeys.',
  conversationCount,
  actions,
  className,
  ...props
}: JourneyConversationListHeaderProps) {
  return (
    <header
      {...props}
      className={cn(
        'flex flex-wrap items-start justify-between gap-3',
        className,
      )}
    >
      <div className="min-w-0 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            {title}
          </h2>

          {conversationCount !== undefined &&
            Number.isFinite(conversationCount) && (
              <span className="rounded-full bg-[var(--background-muted)] px-2 py-0.5 text-xs font-medium text-[var(--foreground-muted)]">
                {conversationCount}
              </span>
            )}
        </div>

        {description && (
          <p className="text-sm text-[var(--foreground-muted)]">
            {description}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex shrink-0 items-center gap-2">
          {actions}
        </div>
      )}
    </header>
  );
}

export default JourneyConversationListHeader;
