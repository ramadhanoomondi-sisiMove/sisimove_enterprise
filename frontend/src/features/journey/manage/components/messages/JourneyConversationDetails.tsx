
'use client';

import type {
  ProviderJourneyMessage,
} from '../../models/provider-journey-message.model';

export interface JourneyConversationDetailsProps {
  readonly conversationPublicId: string;
  readonly messages: readonly ProviderJourneyMessage[];
  readonly isLoading?: boolean;
  readonly error?: string | null;
  readonly className?: string;
}

function getMessageContent(
  message: ProviderJourneyMessage,
): string {
  if (!message.isUsable) {
    return 'This message is unavailable.';
  }

  if (message.isText) {
    return message.content?.trim() || 'Empty message';
  }

  if (message.isImage) {
    return 'Image message';
  }

  if (message.isFile) {
    return 'File message';
  }

  if (message.isSystem) {
    return message.content?.trim() || 'System message';
  }

  return 'Message';
}

function formatMessageDate(date: Date): string {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    return '';
  }

  return date.toLocaleString();
}

export function JourneyConversationDetails({
  conversationPublicId,
  messages,
  isLoading = false,
  error = null,
  className,
}: JourneyConversationDetailsProps) {
  const conversationMessages = messages
    .filter(
      (message) =>
        message.conversationPublicId === conversationPublicId,
    )
    .slice()
    .sort(
      (left, right) =>
        left.sentAt.getTime() - right.sentAt.getTime(),
    );

  return (
    <section
      aria-label="Conversation messages"
      className={[
        'flex min-h-0 flex-col gap-4',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {isLoading && (
        <div
          role="status"
          className="py-6 text-center text-sm text-muted-foreground"
        >
          Loading messages...
        </div>
      )}

      {!isLoading && error && (
        <div
          role="alert"
          className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
        >
          {error}
        </div>
      )}

      {!isLoading && !error && conversationMessages.length === 0 && (
        <div
          role="status"
          className="rounded-xl border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground"
        >
          No messages in this conversation yet.
        </div>
      )}

      {!isLoading && !error && conversationMessages.length > 0 && (
        <ol className="flex flex-col gap-3">
          {conversationMessages.map((message) => (
            <li
              key={message.publicId}
              className="rounded-xl border border-border bg-card p-4"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-muted-foreground">
                  {message.isSystem
                    ? 'System'
                    : message.senderPublicId}
                </span>

                <time
                  dateTime={message.sentAt.toISOString()}
                  className="text-xs text-muted-foreground"
                >
                  {formatMessageDate(message.sentAt)}
                </time>
              </div>

              <p className="whitespace-pre-wrap break-words text-sm">
                {getMessageContent(message)}
              </p>

              {(message.isEdited ||
                message.isDeleted ||
                message.isModerated) && (
                <div className="mt-2 flex flex-wrap gap-2 text-xs text-muted-foreground">
                  {message.isEdited && <span>Edited</span>}
                  {message.isDeleted && <span>Deleted</span>}
                  {message.isModerated && <span>Moderated</span>}
                </div>
              )}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
