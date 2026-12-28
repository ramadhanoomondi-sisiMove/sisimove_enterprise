
'use client';

import { useCallback } from 'react';
import type { FormEvent } from 'react';

import { cn } from '@/foundation/utils/cn';

import { JourneyMessageAttachmentButton } from './JourneyMessageAttachmentButton';
import { JourneyMessageInput } from './JourneyMessageInput';
import { JourneyMessageSendButton } from './JourneyMessageSendButton';

export interface JourneyMessageComposerProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly onSend: (content: string) => void;
  readonly onFilesSelected?: (files: File[]) => void;
  readonly sending?: boolean;
  readonly disabled?: boolean;
  readonly error?: string;
  readonly placeholder?: string;
  readonly accept?: string;
  readonly multipleAttachments?: boolean;
  readonly className?: string;
}

export function JourneyMessageComposer({
  value,
  onChange,
  onSend,
  onFilesSelected,
  sending = false,
  disabled = false,
  error,
  placeholder = 'Write a message...',
  accept,
  multipleAttachments = false,
  className,
}: JourneyMessageComposerProps) {
  const isDisabled = disabled || sending;
  const canSend = value.trim().length > 0 && !isDisabled;

  const handleSend = useCallback(() => {
    const content = value.trim();

    if (!content || isDisabled) {
      return;
    }

    onSend(content);
  }, [value, isDisabled, onSend]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    handleSend();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        'flex w-full items-end gap-2',
        'rounded-xl border border-[var(--border)]',
        'bg-[var(--surface)] p-2',
        className,
      )}
    >
      {onFilesSelected && (
        <JourneyMessageAttachmentButton
          accept={accept}
          multiple={multipleAttachments}
          disabled={isDisabled}
          onFilesSelected={onFilesSelected}
        />
      )}

      <div className="min-w-0 flex-1">
        <JourneyMessageInput
          value={value}
          onChange={onChange}
          onSubmitMessage={handleSend}
          disabled={isDisabled}
          placeholder={placeholder}
          error={error}
          aria-label="Write a journey message"
        />
      </div>

      <JourneyMessageSendButton
        type="submit"
        sending={sending}
        disabled={!canSend}
      />
    </form>
  );
}

export default JourneyMessageComposer;
