
// -----------------------------------------------------------------------------
// Path: src/app/(authenticated)/my-journeys/[publicId]/messages/page.tsx
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Messages Page
//
// -----------------------------------------------------------------------------

'use client';

import {
  useCallback,
  useMemo,
  useState,
} from 'react';

import {
  useParams,
} from 'next/navigation';

import {
  useCurrentIdentity,
} from '@/features/identity/hooks/use-current-identity';

import {
  useProviderJourneyConversations,
} from '@/features/journey/manage/hooks/useProviderJourneyConversations';

import {
  useProviderJourneyConversation,
} from '@/features/journey/manage/hooks/useProviderJourneyConversation';

import {
  useProviderJourneyMessages,
} from '@/features/journey/manage/hooks/useProviderJourneyMessages';

import {
  useProviderJourneyMessageOperations,
} from '@/features/journey/manage/hooks/useProviderJourneyMessageOperations';

import type {
  ProviderJourneyMessage,
} from '@/features/journey/manage/models/provider-journey-message.model';

import type {
  ProviderJourneyConversation,
} from '@/features/journey/manage/models/provider-journey-conversation.model';

import {
  JourneyMessagesPanel,
} from '@/features/journey/manage/components/messages/JourneyMessagesPanel';

import type {
  JourneyMessageGroupData,
} from '@/features/journey/manage/components/messages/thread/JourneyMessageList';

// =============================================================================
// Helpers
// =============================================================================

function getParticipantDisplayName(
  conversation: ProviderJourneyConversation | null,
  memberPublicId: string,
): string {
  const participant = conversation?.participants.find(
    (item) => item.memberPublicId === memberPublicId,
  );

  if (!participant) {
    return 'Journey participant';
  }

  if (participant.isProvider) {
    return 'Provider';
  }

  if (participant.isPassenger) {
    return 'Passenger';
  }

  return 'Journey participant';
}

function groupMessagesBySender(
  messages: readonly ProviderJourneyMessage[],
  conversation: ProviderJourneyConversation | null,
  currentIdentityPublicId: string | undefined,
): JourneyMessageGroupData[] {
  const orderedMessages = [...messages].sort(
    (first, second) =>
      first.sentAt.getTime() - second.sentAt.getTime(),
  );

  const groups: JourneyMessageGroupData[] = [];

  for (const message of orderedMessages) {
    const isCurrentUser =
      Boolean(currentIdentityPublicId) &&
      message.senderPublicId === currentIdentityPublicId;

    const senderName = isCurrentUser
      ? 'You'
      : getParticipantDisplayName(
          conversation,
          message.senderPublicId,
        );

    const previousGroup = groups[groups.length - 1];

    if (
      previousGroup &&
      previousGroup.messages[0]?.senderPublicId ===
        message.senderPublicId
    ) {
      groups[groups.length - 1] = {
        ...previousGroup,
        messages: [
          ...previousGroup.messages,
          message,
        ],
      };

      continue;
    }

    groups.push({
      id: `${message.senderPublicId}-${message.publicId}`,
      messages: [message],
      senderName,
      isCurrentUser,
    });
  }

  return groups;
}

// =============================================================================
// Page
// =============================================================================

export default function ProviderJourneyMessagesPage() {
  const params = useParams<{
    publicId: string;
  }>();

  const journeyPublicId =
    typeof params.publicId === 'string'
      ? params.publicId.trim()
      : '';

  // ---------------------------------------------------------------------------
  // Current Identity
  // ---------------------------------------------------------------------------

  const {
    data: identity,
  } = useCurrentIdentity();

  // ---------------------------------------------------------------------------
  // Conversation Directory
  // ---------------------------------------------------------------------------

  const {
    conversations,
    isLoading: isConversationsLoading,
  } = useProviderJourneyConversations(
    journeyPublicId,
    {
      enabled: journeyPublicId.length > 0,
    },
  );

  // ---------------------------------------------------------------------------
  // Conversation Selection
  // ---------------------------------------------------------------------------

  const [
    requestedConversationPublicId,
    setRequestedConversationPublicId,
  ] = useState<string | undefined>();

  // Derive the selected conversation from available data.
  // This avoids synchronously setting state inside an effect.
  const selectedConversationPublicId = useMemo(() => {
    if (conversations.length === 0) {
      return undefined;
    }

    const requestedConversationExists =
      requestedConversationPublicId &&
      conversations.some(
        (conversation) =>
          conversation.publicId ===
          requestedConversationPublicId,
      );

    return requestedConversationExists
      ? requestedConversationPublicId
      : conversations[0].publicId;
  }, [
    conversations,
    requestedConversationPublicId,
  ]);

  // ---------------------------------------------------------------------------
  // Selected Conversation Details
  // ---------------------------------------------------------------------------

  const {
    conversation: conversationDetails,
    isLoading: isConversationDetailsLoading,
  } = useProviderJourneyConversation(
    selectedConversationPublicId ?? '',
    {
      enabled: Boolean(selectedConversationPublicId),
    },
  );

  const selectedConversation = useMemo(
    () =>
      conversationDetails ??
      conversations.find(
        (conversation) =>
          conversation.publicId ===
          selectedConversationPublicId,
      ) ??
      null,
    [
      conversationDetails,
      conversations,
      selectedConversationPublicId,
    ],
  );

  // ---------------------------------------------------------------------------
  // Conversation Messages
  // ---------------------------------------------------------------------------

  const messageFilters = useMemo(
    () => ({
      conversationPublicId:
        selectedConversationPublicId,
    }),
    [selectedConversationPublicId],
  );

  const {
    messages,
    isLoading: isMessagesLoading,
  } = useProviderJourneyMessages(
    messageFilters,
    {
      enabled: Boolean(selectedConversationPublicId),
    },
  );

  // ---------------------------------------------------------------------------
  // Message Operations
  // ---------------------------------------------------------------------------

  const {
    sendMessageAsync,
    isSending,
  } = useProviderJourneyMessageOperations();

  const [
    messageValue,
    setMessageValue,
  ] = useState('');

  const handleSelectConversation = useCallback(
    (conversationPublicId: string) => {
      setRequestedConversationPublicId(
        conversationPublicId,
      );

      setMessageValue('');
    },
    [],
  );

  const handleSendMessage = useCallback(
    async () => {
      const conversationPublicId =
        selectedConversation?.publicId;

      const content = messageValue.trim();

      if (
        !conversationPublicId ||
        !content ||
        !selectedConversation.canReceiveMessages ||
        isSending
      ) {
        return;
      }

      try {
        await sendMessageAsync({
          conversationPublicId,
          request: {
            type: 'TEXT',
            content,
          },
        });

        setMessageValue('');
      } catch {
        // Preserve the message text so the provider can retry.
      }
    },
    [
      selectedConversation,
      messageValue,
      isSending,
      sendMessageAsync,
    ],
  );

  // ---------------------------------------------------------------------------
  // Message Grouping
  // ---------------------------------------------------------------------------

  const messageGroups = useMemo(
    () =>
      groupMessagesBySender(
        messages,
        selectedConversation,
        identity?.publicId,
      ),
    [
      messages,
      selectedConversation,
      identity?.publicId,
    ],
  );

  // ---------------------------------------------------------------------------
  // Participant Display Information
  // ---------------------------------------------------------------------------

  const profilesByMemberPublicId = useMemo(() => {
    if (!selectedConversation) {
      return {};
    }

    return Object.fromEntries(
      selectedConversation.participants.map(
        (participant) => [
          participant.memberPublicId,
          {
            displayName: participant.isProvider
              ? 'Provider'
              : participant.isPassenger
                ? 'Passenger'
                : 'Journey participant',
          },
        ],
      ),
    );
  }, [selectedConversation]);

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <JourneyMessagesPanel
      conversations={conversations}
      selectedConversation={
        selectedConversation ?? undefined
      }
      selectedConversationPublicId={
        selectedConversationPublicId
      }
      messageGroups={messageGroups}
      isConversationsLoading={
        isConversationsLoading
      }
      isConversationLoading={
        Boolean(selectedConversationPublicId) &&
        isConversationDetailsLoading &&
        !selectedConversation
      }
      isMessagesLoading={isMessagesLoading}
      isSendingMessage={isSending}
      messageValue={messageValue}
      onMessageChange={setMessageValue}
      onSendMessage={handleSendMessage}
      onSelectConversation={
        handleSelectConversation
      }
      profilesByMemberPublicId={
        profilesByMemberPublicId
      }
      disabled={
        !selectedConversation ||
        !selectedConversation.canReceiveMessages
      }
    />
  );
}
