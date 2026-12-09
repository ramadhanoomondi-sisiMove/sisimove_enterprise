import { Badge, type BadgeProps, type BadgeVariant } from '@/components/ui';

import {
  AdminMessagingConversationStatus,
  AdminMessagingParticipantStatus,
  AdminMessagingMessageStatus,
} from '@/features/admin/communications/messaging';

type MessagingStatus =
  | AdminMessagingConversationStatus
  | AdminMessagingParticipantStatus
  | AdminMessagingMessageStatus;

export interface MessagingStatusBadgeProps
  extends Omit<BadgeProps, 'children' | 'variant'> {
  status: MessagingStatus;
}

const STATUS_PRESENTATION: Record<
  MessagingStatus,
  { label: string; variant: BadgeVariant }
> = {
  [AdminMessagingConversationStatus.ACTIVE]: {
    label: 'Active',
    variant: 'success',
  },
  [AdminMessagingConversationStatus.CLOSED]: {
    label: 'Closed',
    variant: 'default',
  },
  [AdminMessagingParticipantStatus.LEFT]: {
    label: 'Left',
    variant: 'default',
  },
  [AdminMessagingParticipantStatus.REMOVED]: {
    label: 'Removed',
    variant: 'danger',
  },
  [AdminMessagingMessageStatus.SENT]: {
    label: 'Sent',
    variant: 'success',
  },
  [AdminMessagingMessageStatus.EDITED]: {
    label: 'Edited',
    variant: 'brand',
  },
  [AdminMessagingMessageStatus.DELETED]: {
    label: 'Deleted',
    variant: 'default',
  },
  [AdminMessagingMessageStatus.MODERATED]: {
    label: 'Moderated',
    variant: 'warning',
  },
};

export function MessagingStatusBadge({
  status,
  ...props
}: MessagingStatusBadgeProps) {
  const presentation = STATUS_PRESENTATION[status];

  return (
    <Badge variant={presentation.variant} {...props}>
      {presentation.label}
    </Badge>
  );
}