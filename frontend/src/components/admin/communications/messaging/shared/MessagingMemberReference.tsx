import {
  Avatar,
  Badge,
  type AvatarSize,
} from '@/components/ui';

import { cn } from '@/foundation/utils/cn';

import {
  AdminMessagingParticipantRole,
  AdminMessagingParticipantStatus,
} from '@/features/admin/communications/messaging';

import { MessagingPublicId } from './MessagingPublicId';
import { MessagingStatusBadge } from './MessagingStatusBadge';

export interface MessagingMemberReferenceProps {
  memberPublicId: string;
  displayName?: string | null;
  avatarUrl?: string | null;
  role?: AdminMessagingParticipantRole;
  status?: AdminMessagingParticipantStatus;
  avatarSize?: AvatarSize;
  showPublicId?: boolean;
  className?: string;
}

const ROLE_LABELS: Record<AdminMessagingParticipantRole, string> = {
  [AdminMessagingParticipantRole.PROVIDER]: 'Provider',
  [AdminMessagingParticipantRole.PASSENGER]: 'Passenger',
};

export function MessagingMemberReference({
  memberPublicId,
  displayName,
  avatarUrl,
  role,
  status,
  avatarSize = 'md',
  showPublicId = false,
  className,
}: MessagingMemberReferenceProps) {
  const name = displayName?.trim() || 'SisiMove member';

  return (
    <div className={cn('flex min-w-0 items-center gap-3', className)}>
      <Avatar
        src={avatarUrl}
        alt={name}
        fallback={name}
        size={avatarSize}
      />

      <div className="flex min-w-0 flex-col gap-1">
        <span className="truncate text-sm font-medium text-[var(--foreground)]">
          {name}
        </span>

        <div className="flex flex-wrap items-center gap-1.5">
          {role && (
            <Badge variant="outline" size="sm">
              {ROLE_LABELS[role]}
            </Badge>
          )}

          {status && (
            <MessagingStatusBadge status={status} size="sm" />
          )}
        </div>

        {showPublicId && (
          <MessagingPublicId publicId={memberPublicId} />
        )}
      </div>
    </div>
  );
}