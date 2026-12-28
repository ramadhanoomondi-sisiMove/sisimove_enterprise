
import type { HTMLAttributes, ReactNode } from 'react';

import { Badge } from '@/components/ui/badge';
import { cn } from '@/foundation/utils/cn';

export interface JourneyConversationHeaderProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  readonly title: string;
  readonly subtitle?: string;
  readonly status?: string;
  readonly participantCount?: number;
  readonly leadingContent?: ReactNode;
  readonly actions?: ReactNode;
}

export function JourneyConversationHeader({
  title,
  subtitle,
  status,
  participantCount,
  leadingContent,
  actions,
  className,
  ...props
}: JourneyConversationHeaderProps) {
  return (
    <header
      {...props}
      className={cn(
        'flex flex-wrap items-center justify-between gap-4',
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        {leadingContent && (
          <div className="shrink-0">
            {leadingContent}
          </div>
        )}

        <div className="min-w-0 space-y-1">
          <h2 className="truncate text-base font-semibold text-[var(--foreground)]">
            {title}
          </h2>

          {subtitle && (
            <p className="text-sm text-[var(--foreground-muted)]">
              {subtitle}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2">
            {status && (
              <Badge variant="outline" size="sm">
                {status}
              </Badge>
            )}

            {participantCount !== undefined &&
              Number.isFinite(participantCount) && (
                <span className="text-xs text-[var(--foreground-muted)]">
                  {participantCount} participants
                </span>
              )}
          </div>
        </div>
      </div>

      {actions && (
        <div className="flex shrink-0 items-center gap-2">
          {actions}
        </div>
      )}
    </header>
  );
}

export default JourneyConversationHeader;
