
import type { AdminMessagingMessage } from '@/features/admin/communications/messaging/models';

import { Card } from '@/components/ui';
import { MessagingPublicId } from '@/components/admin/communications/messaging/shared';
import { cn } from '@/foundation/utils/cn';

export interface MessagingConversationTimelineItemProps {
  readonly message: AdminMessagingMessage;
  readonly className?: string;
}

function formatDateTime(value: Date): string {
  return new Intl.DateTimeFormat('en-KE', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(value);
}

function getMessageTypeLabel(message: AdminMessagingMessage): string {
  if (message.isSystem) return 'System';
  if (message.isImage) return 'Image';
  if (message.isFile) return 'File';
  return 'Text';
}

export function MessagingConversationTimelineItem({
  message,
  className,
}: MessagingConversationTimelineItemProps) {
  return (
    <Card
      variant="default"
      padding="md"
      className={cn('min-w-0', className)}
    >
      <div className="flex min-w-0 flex-col gap-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
              {getMessageTypeLabel(message)}
            </span>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-medium text-[var(--foreground)]">
                Sender
              </span>
              <MessagingPublicId publicId={message.senderPublicId} />
            </div>
          </div>

          <span className="text-xs text-[var(--foreground-muted)]">
            {formatDateTime(message.sentAt)}
          </span>
        </div>

        {message.hasContent && (
          <p className="whitespace-pre-wrap break-words text-sm text-[var(--foreground-secondary)]">
            {message.content}
          </p>
        )}

        {message.hasAsset && message.assetPublicId && (
          <div className="space-y-1 border-t border-[var(--border)] pt-3">
            <span className="text-xs font-medium text-[var(--foreground-muted)]">
              Attachment reference
            </span>
            <MessagingPublicId publicId={message.assetPublicId} />
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-3">
          <span className="rounded-full bg-[var(--background-muted)] px-2.5 py-1 text-xs text-[var(--foreground-secondary)]">
            {message.status}
          </span>

          {message.isEdited && (
            <span className="text-xs text-[var(--foreground-muted)]">
              Edited
            </span>
          )}

          {message.isDeleted && (
            <span className="text-xs text-[var(--foreground-muted)]">
              Deleted
            </span>
          )}

          {message.isModerated && (
            <span className="text-xs text-[var(--foreground-muted)]">
              Moderated
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}
