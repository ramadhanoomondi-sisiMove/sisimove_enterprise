import {
  Card,
} from '@/components/ui';

import {
  cn,
} from '@/foundation/utils/cn';

import {
  NotificationMemberReference,
} from '../../shared';

export interface NotificationPreferenceMemberPanelProps {
  memberPublicId: string;
  className?: string;
}

export function NotificationPreferenceMemberPanel({
  memberPublicId,
  className,
}: NotificationPreferenceMemberPanelProps) {
  return (
    <Card
      variant="outlined"
      padding="md"
      className={cn(
        'flex flex-col gap-3',
        className,
      )}
    >
      <div className="flex flex-col gap-1">
        <h3 className="text-sm font-semibold text-foreground">
          Member information
        </h3>

        <p className="text-sm text-muted-foreground">
          Member linked to this notification preference record.
        </p>
      </div>

      <NotificationMemberReference
        memberPublicId={memberPublicId}
      />
    </Card>
  );
}

export default NotificationPreferenceMemberPanel;