
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Resolution Form
 * -----------------------------------------------------------------------------
 *
 * Provides the form for recording a support case resolution.
 *
 * Responsibilities:
 *
 * - Capture the resolution type.
 * - Capture the resolution summary.
 * - Validate required fields.
 * - Submit resolution details to the parent component.
 * - Support disabled and submitting states.
 *
 * The parent component owns:
 * - Resolution type options.
 * - Resolution creation API calls.
 * - Mutation state and error handling.
 * - Permission checks.
 * - Query cache updates.
 *
 * -----------------------------------------------------------------------------
 */

'use client';

import { useState, type FormEvent } from 'react';

import { FileCheck } from 'lucide-react';

import {
  Button,
  Select,
  Textarea,
  type SelectOption,
} from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface AdminSupportResolutionFormProps {
  /** Available resolution types supplied by the parent. */
  resolutionTypeOptions: SelectOption[];

  /** Callback invoked with the selected type and summary. */
  onSubmit: (values: {
    type: string;
    summary: string;
  }) => void | Promise<void>;

  /** Whether the form is disabled. */
  disabled?: boolean;

  /** Whether resolution submission is in progress. */
  isSubmitting?: boolean;

  /** Optional submission error message. */
  error?: string | null;

  /** Maximum permitted summary length. */
  maxLength?: number;

  /** Additional CSS classes. */
  className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportResolutionForm({
  resolutionTypeOptions,
  onSubmit,
  disabled = false,
  isSubmitting = false,
  error,
  maxLength = 5000,
  className,
}: AdminSupportResolutionFormProps) {
  // ---------------------------------------------------------------------------
  // State
  // ---------------------------------------------------------------------------

  const [type, setType] = useState('');
  const [summary, setSummary] = useState('');

  // ---------------------------------------------------------------------------
  // Derived State
  // ---------------------------------------------------------------------------

  const trimmedSummary = summary.trim();

  const canSubmit =
    type.length > 0 &&
    trimmedSummary.length > 0 &&
    trimmedSummary.length <= maxLength &&
    resolutionTypeOptions.some((option) => option.value === type) &&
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

    await onSubmit({
      type,
      summary: trimmedSummary,
    });

    setType('');
    setSummary('');
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <form
      onSubmit={handleSubmit}
      className={className}
    >
      <div className="space-y-4">
        {/* ----------------------------------------------------------------- */}
        {/* Resolution Type                                                   */}
        {/* ----------------------------------------------------------------- */}

        <Select
          label="Resolution type"
          value={type}
          onChange={(event) => setType(event.target.value)}
          options={[
            {
              value: '',
              label: 'Select a resolution type',
            },
            ...resolutionTypeOptions,
          ]}
          disabled={disabled || isSubmitting}
          fullWidth
        />

        {/* ----------------------------------------------------------------- */}
        {/* Resolution Summary                                                */}
        {/* ----------------------------------------------------------------- */}

        <div className="space-y-2">
          <Textarea
            value={summary}
            onChange={(event) => setSummary(event.target.value)}
            placeholder="Describe how this support case was resolved..."
            disabled={disabled || isSubmitting}
            maxLength={maxLength}
            rows={5}
            fullWidth
            aria-label="Resolution summary"
          />

          <p
            className="text-xs text-muted-foreground"
            aria-live="polite"
          >
            {summary.length.toLocaleString()} / {maxLength.toLocaleString()}
          </p>
        </div>

        {/* ----------------------------------------------------------------- */}
        {/* Submission Error                                                  */}
        {/* ----------------------------------------------------------------- */}

        {error && (
          <p
            role="alert"
            className="text-sm text-destructive"
          >
            {error}
          </p>
        )}

        {/* ----------------------------------------------------------------- */}
        {/* Submit Action                                                     */}
        {/* ----------------------------------------------------------------- */}

        <div className="flex justify-end">
          <Button
            type="submit"
            disabled={!canSubmit}
            loading={isSubmitting}
            leadingIcon={
              <FileCheck size={16} aria-hidden="true" />
            }
          >
            Record resolution
          </Button>
        </div>
      </div>
    </form>
  );
}
