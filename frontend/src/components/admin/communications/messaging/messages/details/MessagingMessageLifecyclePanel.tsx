
import type { AdminMessagingMessage } from '@/features/admin/communications/messaging/models/admin-messaging-message.model';

import { cn } from '@/foundation/utils/cn';

export interface MessagingMessageLifecyclePanelProps {
  readonly message: AdminMessagingMessage;
  readonly className?: string;
}

function formatTimestamp(value?: Date): string {
  if (!value) {
    return 'Not recorded';
  }

  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Invalid timestamp';
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

function StatusItem({
  label,
  active,
}: {
  readonly label: string;
  readonly active: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm text-[var(--muted-foreground)]">
        {label}
      </span>

      <span
        className={cn(
          'rounded-full px-2.5 py-1 text-xs font-medium',
          active
            ? 'bg-[var(--surface-muted)] text-[var(--foreground)]'
            : 'bg-[var(--surface)] text-[var(--muted-foreground)]',
        )}
      >
        {active ? 'Yes' : 'No'}
      </span>
    </div>
  );
}

export function MessagingMessageLifecyclePanel({
  message,
  className,
}: MessagingMessageLifecyclePanelProps) {
  const lifecycleItems = [
    { label: 'Sent', value: message.isSent },
    { label: 'Edited', value: message.isEdited },
    { label: 'Deleted', value: message.isDeleted },
    { label: 'Moderated', value: message.isModerated },
    { label: 'Usable', value: message.isUsable },
  ];

  const timestampItems = [
    { label: 'Sent at', value: message.sentAt },
    { label: 'Edited at', value: message.editedAt },
    { label: 'Deleted at', value: message.deletedAt },
    { label: 'Moderated at', value: message.moderatedAt },
  ];

  return (
    <section
      className={cn('space-y-4', className)}
      aria-labelledby="message-lifecycle-heading"
    >
      <div>
        <h3
          id="message-lifecycle-heading"
          className="text-sm font-semibold text-[var(--foreground)]"
        >
          Message Lifecycle
        </h3>

        <p className="mt-1 text-xs text-[var(--muted-foreground)]">
          Current message states and lifecycle timestamps.
        </p>
      </div>

      <div className="space-y-3 rounded-lg border border-[var(--border)] p-4">
        <h4 className="text-xs font-semibold text-[var(--foreground)]">
          Lifecycle States
        </h4>

        {lifecycleItems.map((item) => (
          <StatusItem
            key={item.label}
            label={item.label}
            active={item.value}
          />
        ))}
      </div>

      <div className="space-y-3 rounded-lg border border-[var(--border)] p-4">
        <h4 className="text-xs font-semibold text-[var(--foreground)]">
          Lifecycle Timestamps
        </h4>

        <dl className="space-y-3">
          {timestampItems.map((item) => (
            <div
              key={item.label}
              className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between"
            >
              <dt className="text-xs text-[var(--muted-foreground)]">
                {item.label}
              </dt>

              <dd className="text-sm text-[var(--foreground)]">
                {formatTimestamp(item.value)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default MessagingMessageLifecyclePanel;
