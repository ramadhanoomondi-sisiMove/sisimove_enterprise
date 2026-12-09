
import { Badge } from '@/components/ui';

import {
  AdminMessagingParticipantRole,
} from '@/features/admin/communications/messaging/models';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface MessagingParticipantRoleBadgeProps {
  readonly role: AdminMessagingParticipantRole;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function MessagingParticipantRoleBadge({
  role,
  className,
}: MessagingParticipantRoleBadgeProps) {
  const presentation = {
    [AdminMessagingParticipantRole.PROVIDER]: {
      label: 'Provider',
      variant: 'brand' as const,
    },
    [AdminMessagingParticipantRole.PASSENGER]: {
      label: 'Passenger',
      variant: 'default' as const,
    },
  }[role];

  return (
    <Badge
      variant={presentation.variant}
      className={cn(className)}
    >
      {presentation.label}
    </Badge>
  );
}
