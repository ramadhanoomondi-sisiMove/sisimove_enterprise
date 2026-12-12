
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Note Composer
 * -----------------------------------------------------------------------------
 *
 * Provides the internal note composition interface for a support case.
 *
 * Responsibilities:
 *
 * - Capture internal note content.
 * - Submit trimmed note content to the parent.
 * - Support controlled input state.
 * - Display submission errors.
 * - Prevent empty or invalid submissions.
 * - Support disabled and submitting states.
 *
 * The parent component owns:
 * - Note creation API calls.
 * - Mutation state.
 * - Permission checks.
 * - Query cache updates.
 *
 * -----------------------------------------------------------------------------
 */

'use client';

import { useState, type FormEvent } from 'react';

import { FilePlus2 } from 'lucide-react';

import { Button, Textarea } from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface AdminSupportNoteComposerProps {
  /** Callback invoked with the trimmed note content. */
  onSubmit: (content: string) => void | Promise<void>;

  /** Whether the composer is disabled. */
  disabled?: boolean;

  /** Whether note submission is in progress. */
  isSubmitting?: boolean;

  /** Optional submission error message. */
  error?: string | null;

  /** Maximum permitted note length. */
  maxLength?: number;

  /** Placeholder displayed in the note field. */
  placeholder?: string;

  /** Additional CSS classes. */
  className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportNoteComposer({
  onSubmit,
  disabled = false,
  isSubmitting = false,
  error,
  maxLength = 5000,
  placeholder = 'Write an internal note...',
  className,
}: AdminSupportNoteComposerProps) {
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
          aria-label="Write an internal support note"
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
            leadingIcon={
              <FilePlus2 size={16} aria-hidden="true" />
            }
          >
            Add internal note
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
