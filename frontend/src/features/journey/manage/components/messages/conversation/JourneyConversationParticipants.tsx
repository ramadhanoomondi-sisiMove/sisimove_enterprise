
import type { HTMLAttributes } from 'react';

import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import type {
  ProviderJourneyConversationParticipant,
  ProviderJourneyConversationParticipantCollection,
} from '@/features/journey/manage/models/provider-journey-conversation.model';
import { cn } from '@/foundation/utils/cn';

export interface JourneyConversationParticipantProfile {
  readonly displayName: string;
  readonly avatarUrl?: string;
}

export interface JourneyConversationParticipantsProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  readonly participants: ProviderJourneyConversationParticipantCollection;
  readonly profilesByMemberPublicId?: Readonly<
    Record<string, JourneyConversationParticipantProfile>
  >;
  readonly title?: string;
}

function getParticipantRole(
  participant: ProviderJourneyConversationParticipant,
): string {
  if (participant.isProvider) return 'Provider';
  if (participant.isPassenger) return 'Passenger';

  return 'Participant';
}

function getParticipantStatus(
  participant: ProviderJourneyConversationParticipant,
): string {
  if (participant.isRemoved) return 'Removed';
  if (participant.hasLeft) return 'Left';
  if (participant.isActive) return 'Active';

  return 'Inactive';
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) return 'P';

  return parts
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
}

export function JourneyConversationParticipants({
  participants,
  profilesByMemberPublicId = {},
  title = 'Participants',
  className,
  ...props
}: JourneyConversationParticipantsProps) {
  return (
    <section
      {...props}
      className={cn('w-full space-y-3', className)}
      aria-label={title}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          {title}
        </h3>

        <Badge variant="outline" size="sm">
          {participants.length}
        </Badge>
      </div>

      {participants.length === 0 ? (
        <p className="text-sm text-[var(--foreground-muted)]">
          No participants are currently listed.
        </p>
      ) : (
        <ul className="space-y-3">
          {participants.map((participant) => {
            const profile =
              profilesByMemberPublicId[participant.memberPublicId];

            const displayName =
              profile?.displayName.trim() ||
              getParticipantRole(participant);

            return (
              <li
                key={participant.publicId}
                className="flex items-center justify-between gap-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar
                    src={profile?.avatarUrl}
                    alt={`${displayName} profile photo`}
                    fallback={getInitials(displayName)}
                    size="sm"
                  />

                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[var(--foreground)]">
                      {displayName}
                    </p>

                    <p className="text-xs text-[var(--foreground-muted)]">
                      {getParticipantRole(participant)}
                    </p>
                  </div>
                </div>

                <Badge
                  size="sm"
                  variant={
                    participant.isActive
                      ? 'success'
                      : 'outline'
                  }
                >
                  {getParticipantStatus(participant)}
                </Badge>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export default JourneyConversationParticipants;