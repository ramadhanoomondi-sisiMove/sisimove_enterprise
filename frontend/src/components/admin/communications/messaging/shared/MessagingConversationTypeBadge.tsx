import { Badge, type BadgeProps } from '@/components/ui';

import { AdminMessagingConversationType } from '@/features/admin/communications/messaging';

export interface MessagingConversationTypeBadgeProps
  extends Omit<BadgeProps, 'children' | 'variant'> {
  type: AdminMessagingConversationType;
}

const LABELS: Record<AdminMessagingConversationType, string> = {
  [AdminMessagingConversationType.JOURNEY]: 'Journey',
  [AdminMessagingConversationType.DIRECT]: 'Direct',
};

export function MessagingConversationTypeBadge({
  type,
  ...props
}: MessagingConversationTypeBadgeProps) {
  return (
    <Badge variant="brand" {...props}>
      {LABELS[type]}
    </Badge>
  );
}