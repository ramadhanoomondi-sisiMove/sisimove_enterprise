
import type { AdminMessagingMessage } from '@/features/admin/communications/messaging/models/admin-messaging-message.model';

import { cn } from '@/foundation/utils/cn';

export interface MessagingMessageIdentityPanelProps {
  readonly message: AdminMessagingMessage;
  readonly className?: string;
}

export function MessagingMessageIdentityPanel({
  message,
  className,
}: MessagingMessageIdentityPanelProps) {
  const identityItems = [
    { label: 'Message ID', value: message.publicId },
    { label: 'Conversation ID', value: message.conversationPublicId },
    { label: 'Sender ID', value: message.senderPublicId },
    { label: 'Message type', value: message.type },
    { label: 'Message status', value: message.status },
  ];

  return (
    <section
      className={cn('space-y-4', className)}
      aria-labelledby="message-identity-heading"
    >
      <div>
        <h3
          id="message-identity-heading"
          className="text-sm font-semibold text-[var(--foreground)]"
        >
          Message Identity
        </h3>
        <p className="mt-1 text-xs text-[var(--muted-foreground)]">
          Identifiers and classification for this message.
        </p>
      </div>

      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {identityItems.map((item) => (
          <div key={item.label} className="min-w-0 space-y-1">
            <dt className="text-xs font-medium text-[var(--muted-foreground)]">
              {item.label}
            </dt>
            <dd className="break-all text-sm text-[var(--foreground)]">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>

      {message.assetPublicId && (
        <div className="space-y-1">
          <p className="text-xs font-medium text-[var(--muted-foreground)]">
            Asset ID
          </p>
          <p className="break-all text-sm text-[var(--foreground)]">
            {message.assetPublicId}
          </p>
        </div>
      )}
    </section>
  );
}

export default MessagingMessageIdentityPanel;
