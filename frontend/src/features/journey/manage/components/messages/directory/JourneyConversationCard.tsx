
'use client';

import type { ButtonHTMLAttributes } from 'react';

import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui';
import type {
  ProviderJourneyConversation,
} from '@/features/journey/manage/models/provider-journey-conversation.model';
import { formatDateTime } from '@/foundation/formatters/date';
import { cn } from '@/foundation/utils/cn';

export interface JourneyConversationCardProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  readonly conversation: ProviderJourneyConversation;
  readonly selected?: boolean;
}

function formatLabel(value: string): string {
  return value
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

export function JourneyConversationCard({
  conversation,
  selected = false,
  className,
  ...props
}: JourneyConversationCardProps) {
  const conversationType = conversation.isJourneyConversation
    ? 'Journey conversation'
    : conversation.isDirectConversation
      ? 'Direct conversation'
      : formatLabel(conversation.type);

  const statusLabel = formatLabel(conversation.status);

  const lastActivity = conversation.lastMessageAt
    ? formatDateTime(conversation.lastMessageAt)
    : 'No messages yet';

  return (
    <button
      {...props}
      type="button"
      aria-pressed={selected}
      className={cn(
        'block w-full rounded-[var(--radius-lg)] text-left',
        'focus-visible:outline-none focus-visible:ring-2',
        'focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2',
        className,
      )}
    >
      <Card
        variant={selected ? 'outlined' : 'default'}
        padding="md"
        className={cn(
          'w-full transition-colors',
          selected && 'border-[var(--brand)]',
          'hover:bg-[var(--background-muted)]',
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-1">
            <h3 className="truncate text-sm font-semibold text-[var(--foreground)]">
              {conversationType}
            </h3>

            <p className="text-xs text-[var(--foreground-muted)]">
              {conversation.participantCount}{' '}
              {conversation.participantCount === 1
                ? 'participant'
                : 'participants'}
            </p>
          </div>

          <Badge
            size="sm"
            variant={conversation.isActive ? 'success' : 'outline'}
          >
            {statusLabel}
          </Badge>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-[var(--foreground-muted)]">
            {lastActivity}
          </span>

          {conversation.hasBooking && (
            <Badge size="sm" variant="outline">
              Booking linked
            </Badge>
          )}
        </div>
      </Card>
    </button>
  );
}

export default JourneyConversationCard;
