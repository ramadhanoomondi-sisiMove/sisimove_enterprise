import {
  Badge,
  type BadgeProps,
  type BadgeVariant,
} from '@/components/ui';

import { AdminMessagingMessageType } from '@/features/admin/communications/messaging';

export interface MessagingMessageTypeBadgeProps
  extends Omit<BadgeProps, 'children' | 'variant'> {
  type: AdminMessagingMessageType;
}

const PRESENTATION: Record<
  AdminMessagingMessageType,
  { label: string; variant: BadgeVariant }
> = {
  [AdminMessagingMessageType.TEXT]: {
    label: 'Text',
    variant: 'default',
  },
  [AdminMessagingMessageType.IMAGE]: {
    label: 'Image',
    variant: 'brand',
  },
  [AdminMessagingMessageType.FILE]: {
    label: 'File',
    variant: 'brand',
  },
  [AdminMessagingMessageType.SYSTEM]: {
    label: 'System',
    variant: 'warning',
  },
};

export function MessagingMessageTypeBadge({
  type,
  ...props
}: MessagingMessageTypeBadgeProps) {
  const presentation = PRESENTATION[type];

  return (
    <Badge variant={presentation.variant} {...props}>
      {presentation.label}
    </Badge>
  );
}