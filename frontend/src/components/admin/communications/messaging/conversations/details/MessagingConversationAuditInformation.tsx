
import type { AdminMessagingConversation } from '@/features/admin/communications/messaging/models';

import { cn } from '@/foundation/utils/cn';

export interface MessagingConversationAuditInformationProps {
  readonly conversation: AdminMessagingConversation;
  readonly className?: string;
}

function formatDateTime(value: Date): string {
  return new Intl.DateTimeFormat('en-KE', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(value);
}

export function MessagingConversationAuditInformation({
  conversation,
  className,
}: MessagingConversationAuditInformationProps) {
  const auditEntries = [
    {
      label: 'Created at',
      value: conversation.createdAt,
    },
    {
      label: 'Last updated',
      value: conversation.updatedAt,
    },
  ];

  return (
    <section
      aria-labelledby="conversation-audit-heading"
      className={cn(
        'rounded-xl border border-[var(--border)]',
        'bg-[var(--surface)] p-5',
        className,
      )}
    >
      <div className="mb-5 space-y-1">
        <h2
          id="conversation-audit-heading"
          className="text-base font-semibold text-[var(--foreground)]"
        >
          Audit information
        </h2>

        <p className="text-sm text-[var(--foreground-muted)]">
          Record creation and modification timestamps.
        </p>
      </div>

      <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {auditEntries.map((entry) => (
          <div key={entry.label} className="space-y-1">
            <dt className="text-xs font-medium text-[var(--foreground-muted)]">
              {entry.label}
            </dt>

            <dd className="text-sm font-medium text-[var(--foreground)]">
              <time dateTime={entry.value.toISOString()}>
                {formatDateTime(entry.value)}
              </time>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
