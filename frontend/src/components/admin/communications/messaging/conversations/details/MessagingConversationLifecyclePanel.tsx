
import type { AdminMessagingConversation } from '@/features/admin/communications/messaging/models';

import { cn } from '@/foundation/utils/cn';

export interface MessagingConversationLifecyclePanelProps {
  readonly conversation: AdminMessagingConversation;
  readonly className?: string;
}

function formatDateTime(value?: Date): string {
  if (!value) {
    return 'Not available';
  }

  return new Intl.DateTimeFormat('en-KE', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(value);
}

export function MessagingConversationLifecyclePanel({
  conversation,
  className,
}: MessagingConversationLifecyclePanelProps) {
  const capabilities = [
    {
      label: 'Can be modified',
      enabled: conversation.canBeModified,
    },
    {
      label: 'Can receive messages',
      enabled: conversation.canReceiveMessages,
    },
    {
      label: 'Can be closed',
      enabled: conversation.canBeClosed,
    },
  ];

  return (
    <section
      aria-labelledby="conversation-lifecycle-heading"
      className={cn(
        'rounded-xl border border-[var(--border)]',
        'bg-[var(--surface)] p-5',
        className,
      )}
    >
      <div className="mb-5 space-y-1">
        <h2
          id="conversation-lifecycle-heading"
          className="text-base font-semibold text-[var(--foreground)]"
        >
          Conversation lifecycle
        </h2>

        <p className="text-sm text-[var(--foreground-muted)]">
          Current lifecycle state and available conversation capabilities.
        </p>
      </div>

      <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1">
          <dt className="text-xs font-medium text-[var(--foreground-muted)]">
            Lifecycle status
          </dt>
          <dd className="text-sm font-semibold text-[var(--foreground)]">
            {conversation.isActive ? 'Active' : 'Inactive'}
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs font-medium text-[var(--foreground-muted)]">
            Closure state
          </dt>
          <dd className="text-sm font-semibold text-[var(--foreground)]">
            {conversation.isClosed ? 'Closed' : 'Not closed'}
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs font-medium text-[var(--foreground-muted)]">
            Closed at
          </dt>
          <dd className="text-sm text-[var(--foreground)]">
            {formatDateTime(conversation.closedAt)}
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs font-medium text-[var(--foreground-muted)]">
            Usable
          </dt>
          <dd className="text-sm text-[var(--foreground)]">
            {conversation.isUsable ? 'Yes' : 'No'}
          </dd>
        </div>
      </dl>

      <div className="mt-6 border-t border-[var(--border)] pt-5">
        <h3 className="mb-3 text-sm font-semibold text-[var(--foreground)]">
          Available capabilities
        </h3>

        <ul className="space-y-3">
          {capabilities.map((capability) => (
            <li
              key={capability.label}
              className="flex items-center justify-between gap-4"
            >
              <span className="text-sm text-[var(--foreground-secondary)]">
                {capability.label}
              </span>

              <span
                className={cn(
                  'rounded-full px-2.5 py-1 text-xs font-medium',
                  capability.enabled
                    ? 'bg-[var(--surface-success)] text-[var(--success)]'
                    : 'bg-[var(--surface-muted)] text-[var(--foreground-muted)]',
                )}
              >
                {capability.enabled ? 'Available' : 'Unavailable'}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
