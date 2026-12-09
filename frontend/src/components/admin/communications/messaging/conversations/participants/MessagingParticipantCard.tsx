
import type { AdminMessagingParticipant } from '@/features/admin/communications/messaging/models';

import { Card } from '@/components/ui';
import { MessagingPublicId } from '@/components/admin/communications/messaging/shared';
import { MessagingParticipantActionsMenu } from '@/components/admin/communications/messaging/operations';

import { MessagingParticipantReadState } from './MessagingParticipantReadState';
import { MessagingParticipantRoleBadge } from './MessagingParticipantRoleBadge';
import { MessagingParticipantStatusBadge } from './MessagingParticipantStatusBadge';

import { cn } from '@/foundation/utils/cn';

export interface MessagingParticipantCardProps {
  readonly participant: AdminMessagingParticipant;

  readonly onMarkRead?: (
    participant: AdminMessagingParticipant,
  ) => void;

  readonly onRemove?: (
    participant: AdminMessagingParticipant,
  ) => void;

  readonly onLeave?: (
    participant: AdminMessagingParticipant,
  ) => void;

  readonly className?: string;
}

export function MessagingParticipantCard({
  participant,
  onMarkRead,
  onRemove,
  onLeave,
  className,
}: MessagingParticipantCardProps) {
  return (
    <Card
      variant="default"
      padding="md"
      className={cn('min-w-0', className)}
    >
      <div className="flex min-w-0 flex-col gap-4">
        <div className="flex min-w-0 items-start justify-between gap-3">
          <div className="min-w-0 space-y-2">
            <p className="text-sm font-semibold text-[var(--foreground)]">
              Participant
            </p>

            <MessagingPublicId
              publicId={participant.memberPublicId}
              label="Member"
            />
          </div>

          <div className="flex shrink-0 flex-wrap justify-end gap-2">
            <MessagingParticipantRoleBadge role={participant.role} />
            <MessagingParticipantStatusBadge status={participant.status} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-4">
          <div className="space-y-1">
            <p className="text-xs text-[var(--foreground-muted)]">
              Participant ID
            </p>

            <MessagingPublicId publicId={participant.publicId} />
          </div>

          <div className="space-y-1">
            <p className="text-xs text-[var(--foreground-muted)]">
              Joined
            </p>

            <p className="text-sm text-[var(--foreground)]">
              {new Intl.DateTimeFormat('en-KE', {
                dateStyle: 'medium',
              }).format(participant.joinedAt)}
            </p>
          </div>
        </div>

        <div className="border-t border-[var(--border)] pt-4">
          <MessagingParticipantReadState participant={participant} />
        </div>

        <div className="border-t border-[var(--border)] pt-4">
          <MessagingParticipantActionsMenu
            participant={participant}
            onMarkRead={onMarkRead}
            onRemove={onRemove}
            onLeave={onLeave}
          />
        </div>
      </div>
    </Card>
  );
}
