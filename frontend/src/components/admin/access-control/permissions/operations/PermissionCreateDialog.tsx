'use client';

import {
  useState,
  type FormEvent,
} from 'react';

import {
  useAdminPermissionOperations,
} from '@/features/admin/access-control/permissions/hooks';

import {
  PermissionOperationFeedback,
} from './PermissionOperationFeedback';

export interface PermissionCreateDialogProps {
  open: boolean;
  onClose: () => void;
  onCreated?: () => void;
  causationId?: string;
}

const initialForm = {
  name: '',
  code: '',
  resource: '',
  action: '',
  description: '',
  isSystem: false,
  isActive: true,
};

export function PermissionCreateDialog({
  open,
  onClose,
  onCreated,
  causationId,
}: PermissionCreateDialogProps) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const {
    createPermissionAsync,
    isCreatingPermission,
  } = useAdminPermissionOperations();

  if (!open) {
    return null;
  }

  function updateField(
    field: keyof typeof initialForm,
    value: string | boolean,
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    setError(null);
    setSuccess(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError(null);
    setSuccess(null);

    try {
      await createPermissionAsync({
        payload: {
          name: form.name.trim(),
          code: form.code.trim(),
          resource: form.resource.trim(),
          action: form.action.trim(),
          ...(form.description.trim()
            ? { description: form.description.trim() }
            : {}),
          isSystem: form.isSystem,
          isActive: form.isActive,
          correlationId: crypto.randomUUID(),
          ...(causationId ? { causationId } : {}),
        },
      });

      setSuccess('Permission created successfully.');
      setForm(initialForm);
      onCreated?.();
    } catch (operationError) {
      setError(
        operationError instanceof Error
          ? operationError.message
          : 'Unable to create permission. Please try again.',
      );
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="permission-create-title"
        className="my-8 w-full max-w-2xl space-y-5 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow-lg)]"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h2
              id="permission-create-title"
              className="text-lg font-semibold text-[var(--foreground)]"
            >
              Create permission
            </h2>

            <p className="text-sm text-[var(--foreground-secondary)]">
              Define a new permission for the access-control system.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isCreatingPermission}
            aria-label="Close create permission dialog"
            className="rounded p-2 text-[var(--foreground-muted)] hover:bg-[var(--background-subtle)] disabled:opacity-50"
          >
            ×
          </button>
        </div>

        <PermissionOperationFeedback
          message={error}
          variant="error"
        />

        <PermissionOperationFeedback
          message={success}
          variant="success"
        />

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="space-y-1">
              <span className="text-sm font-medium text-[var(--foreground)]">
                Permission name
              </span>
              <input
                required
                maxLength={128}
                value={form.name}
                onChange={(event) =>
                  updateField('name', event.target.value)
                }
                placeholder="Create Journey"
                className="w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--brand)]"
              />
            </label>

            <label className="space-y-1">
              <span className="text-sm font-medium text-[var(--foreground)]">
                Permission code
              </span>
              <input
                required
                maxLength={128}
                value={form.code}
                onChange={(event) =>
                  updateField('code', event.target.value)
                }
                placeholder="JOURNEY_CREATE"
                className="w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background)] px-3 py-2 font-mono text-sm text-[var(--foreground)] outline-none focus:border-[var(--brand)]"
              />
            </label>

            <label className="space-y-1">
              <span className="text-sm font-medium text-[var(--foreground)]">
                Resource
              </span>
              <input
                required
                maxLength={128}
                value={form.resource}
                onChange={(event) =>
                  updateField('resource', event.target.value)
                }
                placeholder="JOURNEY"
                className="w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background)] px-3 py-2 font-mono text-sm text-[var(--foreground)] outline-none focus:border-[var(--brand)]"
              />
            </label>

            <label className="space-y-1">
              <span className="text-sm font-medium text-[var(--foreground)]">
                Action
              </span>
              <input
                required
                maxLength={128}
                value={form.action}
                onChange={(event) =>
                  updateField('action', event.target.value)
                }
                placeholder="CREATE"
                className="w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background)] px-3 py-2 font-mono text-sm text-[var(--foreground)] outline-none focus:border-[var(--brand)]"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="text-sm font-medium text-[var(--foreground)]">
              Description
            </span>
            <textarea
              maxLength={512}
              rows={3}
              value={form.description}
              onChange={(event) =>
                updateField('description', event.target.value)
              }
              placeholder="Describe what this permission allows."
              className="w-full resize-y rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--brand)]"
            />
          </label>

          <div className="flex flex-wrap gap-5">
            <label className="flex items-center gap-2 text-sm text-[var(--foreground)]">
              <input
                type="checkbox"
                checked={form.isSystem}
                onChange={(event) =>
                  updateField('isSystem', event.target.checked)
                }
                className="accent-[var(--brand)]"
              />
              System permission
            </label>

            <label className="flex items-center gap-2 text-sm text-[var(--foreground)]">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(event) =>
                  updateField('isActive', event.target.checked)
                }
                className="accent-[var(--brand)]"
              />
              Create as active
            </label>
          </div>

          <div className="flex flex-wrap justify-end gap-2 border-t border-[var(--border-subtle)] pt-4">
            <button
              type="button"
              disabled={isCreatingPermission}
              onClick={onClose}
              className="rounded-[var(--radius-md)] border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--background-subtle)] disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isCreatingPermission}
              className="rounded-[var(--radius-md)] bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--brand-hover)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isCreatingPermission
                ? 'Creating...'
                : 'Create permission'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}