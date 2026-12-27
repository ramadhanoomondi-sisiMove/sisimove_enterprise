
/**
 * -----------------------------------------------------------------------------
 * sisiMove — Journey Confirmation Dialog
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Present confirmation dialogs for Journey operations.
 * - Reuse the shared Dialog primitive.
 * - Support operation-specific content and actions.
 *
 * Architecture:
 * - Presentation only.
 * - Does not execute Journey operations.
 * - Does not manage mutation state.
 * - Leaves confirmation decisions to the consuming component.
 * - Does not introduce external dependencies.
 *
 * -----------------------------------------------------------------------------
 */

import {
  Dialog,
} from '@/components/ui';

import type {
  DialogProps,
} from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export type JourneyConfirmationDialogProps = DialogProps;

// =============================================================================
// Component
// =============================================================================

export function JourneyConfirmationDialog({
  className,
  ...props
}: JourneyConfirmationDialogProps) {
  return (
    <Dialog
      {...props}
      className={[
        'w-full',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    />
  );
}
