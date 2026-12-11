import {
  Badge,
  Card,
} from '@/components/ui';

import {
  cn,
} from '@/foundation/utils/cn';

export interface NotificationPreferenceIdentityPanelProps {
  publicId: string;
  className?: string;
}

export function NotificationPreferenceIdentityPanel({
  publicId,
  className,
}: NotificationPreferenceIdentityPanelProps) {
  return (
    <Card
      variant="outlined"
      padding="md"
      className={cn(
        'flex flex-col gap-3',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold text-foreground">
          Preference identity
        </h3>

        <Badge
          variant="success"
          size="sm"
        >
          Record
        </Badge>
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-xs text-muted-foreground">
          Preference public ID
        </span>

        <code className="break-all rounded-[var(--radius-sm)] bg-[var(--background-muted)] px-3 py-2 text-sm text-foreground">
          {publicId}
        </code>
      </div>
    </Card>
  );
}

export default NotificationPreferenceIdentityPanel;