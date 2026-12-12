
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Message Actions
 * -----------------------------------------------------------------------------
 *
 * Provides contextual actions for an individual support message.
 *
 * Responsibilities:
 *
 * - Render edit and delete actions.
 * - Respect message-level action availability.
 * - Support disabled states.
 * - Keep message mutation logic in the parent component.
 *
 * The parent component owns:
 * - Permission checks.
 * - Opening the message editor.
 * - Delete confirmation.
 * - API mutations.
 * - Query cache updates.
 *
 * -----------------------------------------------------------------------------
 */

import { Pencil, Trash2 } from 'lucide-react';

import { Button } from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface AdminSupportMessageActionsProps {
  /** Callback invoked when the edit action is selected. */
  onEdit?: () => void;

  /** Callback invoked when the delete action is selected. */
  onDelete?: () => void;

  /** Whether the edit action should be displayed. */
  canEdit?: boolean;

  /** Whether the delete action should be displayed. */
  canDelete?: boolean;

  /** Whether all actions should be disabled. */
  disabled?: boolean;

  /** Whether a message mutation is in progress. */
  isProcessing?: boolean;

  /** Additional CSS classes. */
  className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportMessageActions({
  onEdit,
  onDelete,
  canEdit = true,
  canDelete = true,
  disabled = false,
  isProcessing = false,
  className,
}: AdminSupportMessageActionsProps) {
  // ---------------------------------------------------------------------------
  // Derived State
  // ---------------------------------------------------------------------------

  const showEditAction = canEdit && Boolean(onEdit);
  const showDeleteAction = canDelete && Boolean(onDelete);

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  if (!showEditAction && !showDeleteAction) {
    return null;
  }

  return (
    <div
      role="group"
      aria-label="Message actions"
      className={[
        'flex items-center gap-1',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {showEditAction && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={disabled || isProcessing}
          onClick={onEdit}
          leadingIcon={<Pencil size={14} aria-hidden="true" />}
          aria-label="Edit message"
        >
          Edit
        </Button>
      )}

      {showDeleteAction && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={disabled || isProcessing}
          onClick={onDelete}
          leadingIcon={<Trash2 size={14} aria-hidden="true" />}
          aria-label="Delete message"
          className="text-[var(--danger)] hover:text-[var(--danger)]"
        >
          Delete
        </Button>
      )}
    </div>
  );
}
