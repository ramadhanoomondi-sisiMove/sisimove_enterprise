
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Message Composer
 * -----------------------------------------------------------------------------
 *
 * Provides the message composition interface for a support case.
 *
 * Responsibilities:
 *
 * - Capture message content.
 * - Notify the parent when a message is submitted.
 * - Support controlled input state.
 * - Display validation and submission errors.
 * - Prevent submission when disabled or while submitting.
 *
 * The parent component owns:
 * - Message creation API calls.
 * - Mutation state.
 * - Message collection updates.
 * - Permission checks.
 *
 * -----------------------------------------------------------------------------
 */

'use client';

import { useState, type FormEvent } from 'react';

import { Send } from 'lucide-react';

import { Button, Textarea } from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface AdminSupportMessageComposerProps {
  /** Callback invoked with the trimmed message content. */
  onSubmit: (content: string) => void | Promise<void>;

  /** Whether the composer is disabled. */
  disabled?: boolean;

  /** Whether a message submission is in progress. */
  isSubmitting?: boolean;

  /** Optional submission error message. */
  error?: string | null;

  /** Optional maximum message length. */
  maxLength?: number;

  /** Placeholder displayed in the message field. */
  placeholder?: string;

  /** Additional CSS classes. */
  className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportMessageComposer({
  onSubmit,
  disabled = false,
  isSubmitting = false,
  error,
  maxLength = 5000,
  placeholder = 'Write your message...',
  className,
}: AdminSupportMessageComposerProps) {
  // ---------------------------------------------------------------------------
  // State
  // ---------------------------------------------------------------------------

  const [content, setContent] = useState('');

  // ---------------------------------------------------------------------------
  // Derived State
  // ---------------------------------------------------------------------------

  const trimmedContent = content.trim();

  const canSubmit =
    trimmedContent.length > 0 &&
    trimmedContent.length <= maxLength &&
    !disabled &&
    !isSubmitting;

  // ---------------------------------------------------------------------------
  // Submit Handler
  // ---------------------------------------------------------------------------

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!canSubmit) {
      return;
    }

    await onSubmit(trimmedContent);

    setContent('');
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <form
      onSubmit={handleSubmit}
      className={className}
    >
      <div className="space-y-3">
        <Textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder={placeholder}
          disabled={disabled || isSubmitting}
          maxLength={maxLength}
          rows={4}
          fullWidth
          aria-label="Write a support message"
        />

        <div className="flex items-center justify-between gap-3">
          <p
            className="text-xs text-muted-foreground"
            aria-live="polite"
          >
            {content.length.toLocaleString()} / {maxLength.toLocaleString()}
          </p>

          <Button
            type="submit"
            disabled={!canSubmit}
            loading={isSubmitting}
            leadingIcon={<Send size={16} aria-hidden="true" />}          >
            Send message
          </Button>
        </div>

        {error && (
          <p
            role="alert"
            className="text-sm text-destructive"
          >
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
