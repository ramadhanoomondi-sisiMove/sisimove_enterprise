
import type { HTMLAttributes } from 'react';

import { Avatar } from '@/components/ui/avatar';
import { cn } from '@/foundation/utils/cn';

export interface JourneyMessageSenderProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  readonly name: string;
  readonly avatarUrl?: string;
  readonly isCurrentUser?: boolean;
  readonly showAvatar?: boolean;
}

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);

  if (words.length === 0) {
    return 'U';
  }

  return words
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');
}

export function JourneyMessageSender({
  name,
  avatarUrl,
  isCurrentUser = false,
  showAvatar = true,
  className,
  ...props
}: JourneyMessageSenderProps) {
  const displayName = name.trim() || 'Unknown sender';

  return (
    <div
      {...props}
      className={cn(
        'flex min-w-0 items-center gap-2',
        className,
      )}
    >
      {showAvatar && (
        <Avatar
          src={avatarUrl}
          alt={`${displayName} profile photo`}
          fallback={getInitials(displayName)}
          size="sm"
        />
      )}

      <span
        className={cn(
          'min-w-0 truncate text-sm font-medium',
          isCurrentUser
            ? 'text-[var(--brand)]'
            : 'text-[var(--foreground)]',
        )}
      >
        {isCurrentUser ? 'You' : displayName}
      </span>
    </div>
  );
}

export default JourneyMessageSender;
