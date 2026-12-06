
'use client';

import { useState, type FormEvent } from 'react';

import {
  Button,
  Dialog,
  Input,
  Textarea,
} from '@/components/ui';

import {
  useAdminRoleOperations,
} from '@/features/admin/access-control/roles/hooks';

import type {
  AdminRoleCreateRequest,
} from '@/features/admin/access-control/roles/models';

import {
  RoleOperationFeedback,
} from './RoleOperationFeedback';

// =============================================================================
// Types
// =============================================================================

export interface RoleCreateDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onCreated?: () => void;
}

// =============================================================================
// Initial Form State
// =============================================================================

interface RoleCreateFormState {
  code: string;
  name: string;
  displayOrder: string;
  description: string;
  isSystem: boolean;
}

const INITIAL_FORM_STATE: RoleCreateFormState = {
  code: '',
  name: '',
  displayOrder: '0',
  description: '',
  isSystem: false,
};

// =============================================================================
// Error Helper
// =============================================================================

function getErrorMessage(error: unknown): string {
  return error instanceof Error
    ? error.message
    : 'The role could not be created. Please try again.';
}

// =============================================================================
// Role Create Dialog
// =============================================================================

export function RoleCreateDialog({
  open,
  onOpenChange,
  onCreated,
}: RoleCreateDialogProps) {
  const {
    createRoleAsync,
    isCreatingRole,
  } = useAdminRoleOperations();

  const [form, setForm] = useState<RoleCreateFormState>(
    INITIAL_FORM_STATE,
  );

  const [errorMessage, setErrorMessage] = useState<string | null>(
    null,
  );

  function updateForm<K extends keyof RoleCreateFormState>(
    field: K,
    value: RoleCreateFormState[K],
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function handleOpenChange(nextOpen: boolean) {
    if (isCreatingRole) {
      return;
    }

    if (!nextOpen) {
      setForm(INITIAL_FORM_STATE);
      setErrorMessage(null);
    }

    onOpenChange(nextOpen);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    const displayOrder = Number(form.displayOrder);

    if (!Number.isInteger(displayOrder) || displayOrder < 0) {
      setErrorMessage('Display order must be a non-negative whole number.');
      return;
    }

    const payload: AdminRoleCreateRequest = {
      code: form.code.trim(),
      name: form.name.trim(),
      displayOrder,
      isSystem: form.isSystem,
      ...(form.description.trim()
        ? { description: form.description.trim() }
        : {}),
    };

    try {
      await createRoleAsync({ payload });

      setForm(INITIAL_FORM_STATE);
      onOpenChange(false);
      onCreated?.();
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={handleOpenChange}
      title="Create role"
      description="Define a new role in the identity access-control system."
      size="lg"
      closeOnBackdropClick={!isCreatingRole}
      closeOnEscape={!isCreatingRole}
      showCloseButton={!isCreatingRole}
      footer={
        <div className="flex flex-wrap justify-end gap-2">
          <Button
            type="button"
            variant="ghost"
            disabled={isCreatingRole}
            onClick={() => handleOpenChange(false)}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            form="role-create-form"
            loading={isCreatingRole}
            disabled={isCreatingRole}
          >
            Create role
          </Button>
        </div>
      }
    >
      <form
        id="role-create-form"
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <RoleOperationFeedback message={errorMessage} />

        <Input
          id="role-code"
          label="Role code"
          placeholder="e.g. OPERATIONS_MANAGER"
          value={form.code}
          onChange={(event) =>
            updateForm('code', event.target.value)
          }
          required
          disabled={isCreatingRole}
        />

        <Input
          id="role-name"
          label="Role name"
          placeholder="e.g. Operations Manager"
          value={form.name}
          onChange={(event) =>
            updateForm('name', event.target.value)
          }
          required
          disabled={isCreatingRole}
        />

        <Input
          id="role-display-order"
          label="Display order"
          type="number"
          min={0}
          step={1}
          value={form.displayOrder}
          onChange={(event) =>
            updateForm('displayOrder', event.target.value)
          }
          required
          disabled={isCreatingRole}
        />

        <Textarea
          id="role-description"
          label="Description"
          placeholder="Describe the purpose of this role."
          value={form.description}
          onChange={(event) =>
            updateForm('description', event.target.value)
          }
          rows={3}
          disabled={isCreatingRole}
        />

        <label
          htmlFor="role-is-system"
          className="flex cursor-pointer items-start gap-3 rounded-lg border border-[var(--border)] p-3"
        >
          <input
            id="role-is-system"
            type="checkbox"
            checked={form.isSystem}
            onChange={(event) =>
              updateForm('isSystem', event.target.checked)
            }
            disabled={isCreatingRole}
            className="mt-1 size-4 accent-[var(--brand)]"
          />

          <span className="min-w-0">
            <span className="block text-sm font-medium text-[var(--foreground)]">
              System role
            </span>

            <span className="mt-1 block text-xs text-[var(--foreground-muted)]">
              Mark this role as system-managed. The backend remains
              responsible for enforcing system-role rules.
            </span>
          </span>
        </label>
      </form>
    </Dialog>
  );
}
