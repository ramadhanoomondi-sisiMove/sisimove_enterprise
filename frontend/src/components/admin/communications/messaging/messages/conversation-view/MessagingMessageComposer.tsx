
'use client';

import { useState, type FormEvent } from 'react';

import { AdminMessagingMessageType } from '@/features/admin/communications/messaging/models/admin-messaging-message.enums';

import { Input } from '@/components/ui';
import { cn } from '@/foundation/utils/cn';

export interface MessagingMessageComposerProps {
  readonly onSend: (payload: {
    type: AdminMessagingMessageType;
    content: string;
  }) => void | Promise<void>;
  readonly isSending?: boolean;
  readonly disabled?: boolean;
  readonly placeholder?: string;
  readonly className?: string;
}

export function MessagingMessageComposer({
  onSend,
  isSending = false,
  disabled = false,
  placeholder = 'Write a message...',
  className,
}: MessagingMessageComposerProps) {
  const [content, setContent] = useState('');

  const isDisabled = disabled || isSending;
  const canSend = content.trim().length > 0 && !isDisabled;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalizedContent = content.trim();

    if (!normalizedContent || isDisabled) {
      return;
    }

    await onSend({
      type: AdminMessagingMessageType.TEXT,
      content: normalizedContent,
    });

    setContent('');
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        'flex items-center gap-2 border-t border-[var(--border)] bg-[var(--surface)] p-3',
        className,
      )}
    >
      <div className="min-w-0 flex-1">
        <Input
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder={placeholder}
          disabled={isDisabled}
          aria-label="Message"
          autoComplete="off"
        />
      </div>

      <button
        type="submit"
        disabled={!canSend}
        className={cn(
          'inline-flex shrink-0 items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors',
          'bg-[var(--primary)] text-white hover:opacity-90',
          'disabled:cursor-not-allowed disabled:opacity-50',
        )}
      >
        {isSending ? 'Sending...' : 'Send'}
      </button>
    </form>
  );
}

export default MessagingMessageComposer;
