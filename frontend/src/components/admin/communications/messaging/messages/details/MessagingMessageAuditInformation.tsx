
import type { AdminMessagingMessage } from '@/features/admin/communications/messaging/models/admin-messaging-message.model';

import { cn } from '@/foundation/utils/cn';

export interface MessagingMessageAuditInformationProps {
  readonly message: AdminMessagingMessage;
  readonly className?: string;
}

function formatAuditTimestamp(value: Date): string {
  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Invalid timestamp';
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

export function MessagingMessageAuditInformation({
  message,
  className,
}: MessagingMessageAuditInformationProps) {
  const auditItems = [
    {
      label: 'Created at',
      value: formatAuditTimestamp(message.createdAt),
    },
    {
      label: 'Last updated at',
      value: formatAuditTimestamp(message.updatedAt),
    },
  ];

  return (
    <section
      className={cn('space-y-4', className)}
      aria-labelledby="message-audit-heading"
    >
      <div>
        <h3
          id="message-audit-heading"
          className="text-sm font-semibold text-[var(--foreground)]"
        >
          Audit Information
        </h3>

        <p className="mt-1 text-xs text-[var(--muted-foreground)]">
          Record creation and modification history.
        </p>
      </div>

      <dl className="space-y-3 rounded-lg border border-[var(--border)] p-4">
        {auditItems.map((item) => (
          <div
            key={item.label}
            className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between"
          >
            <dt className="text-xs text-[var(--muted-foreground)]">
              {item.label}
            </dt>

            <dd className="text-sm text-[var(--foreground)]">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default MessagingMessageAuditInformation;
