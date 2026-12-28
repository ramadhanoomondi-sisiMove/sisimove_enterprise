
'use client';

import type {
  ChangeEvent,
  InputHTMLAttributes,
  KeyboardEvent,
} from 'react';

import { Input } from '@/components/ui/input';

export interface JourneyMessageInputProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    'value' | 'onChange'
  > {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly onSubmitMessage?: () => void;
  readonly error?: string;
}

export function JourneyMessageInput({
  value,
  onChange,
  onSubmitMessage,
  error,
  disabled = false,
  placeholder = 'Write a message...',
  ...props
}: JourneyMessageInputProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange(event.currentTarget.value);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (
      event.key === 'Enter' &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      onSubmitMessage?.();
    }
  }

  return (
    <Input
      {...props}
      type="text"
      value={value}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      placeholder={placeholder}
      disabled={disabled}
      error={error}
      aria-label={props['aria-label'] ?? 'Message'}
      autoComplete="off"
    />
  );
}

export default JourneyMessageInput;
