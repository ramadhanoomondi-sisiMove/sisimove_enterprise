
import type { HTMLAttributes } from 'react';

import type {
  ProviderJourneyConversation,
} from '@/features/journey/manage/models/provider-journey-conversation.model';
import { Card } from '@/components/ui';
import { cn } from '@/foundation/utils/cn';

import {
  JourneyConversationHeader,
} from './JourneyConversationHeader';
import {
  JourneyConversationParticipants,
  type JourneyConversationParticipantProfile,
} from './JourneyConversationParticipants';
import {
  JourneyConversationGuidance,
} from './JourneyConversationGuidance';

export interface JourneyConversationDetailsProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  readonly conversation: ProviderJourneyConversation;
  readonly title?: string;
  readonly subtitle?: string;
  readonly profilesByMemberPublicId?: Readonly<
    Record<string, JourneyConversationParticipantProfile>
  >;
  readonly showGuidance?: boolean;
  readonly showParticipants?: boolean;
}

export function JourneyConversationDetails({
  conversation,
  title = 'Journey conversation',
  subtitle,
  profilesByMemberPublicId = {},
  showGuidance = true,
  showParticipants = true,
  className,
  ...props
}: JourneyConversationDetailsProps) {
  return (
    <Card
      variant="default"
      padding="md"
      className={cn('w-full space-y-5', className)}
    >
      <div {...props} className="space-y-5">
        <JourneyConversationHeader
          title={title}
          subtitle={subtitle}
          status={conversation.status}
          participantCount={conversation.participantCount}
        />

        {showGuidance && (
          <JourneyConversationGuidance />
        )}

        {showParticipants && (
          <JourneyConversationParticipants
            participants={conversation.participants}
            profilesByMemberPublicId={profilesByMemberPublicId}
          />
        )}
      </div>
    </Card>
  );
}

export default JourneyConversationDetails;
