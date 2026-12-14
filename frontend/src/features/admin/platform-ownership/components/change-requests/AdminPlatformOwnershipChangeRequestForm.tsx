
'use client';

import { useState, type FormEvent } from 'react';

import { Button, Card, Textarea } from '@/components/ui';

export interface AdminPlatformOwnershipChangeRequestFormValues {
  proposedOwnerIdentityPublicId: string;
  reason: string;
  expiresAt?: string;
}

export interface AdminPlatformOwnershipChangeRequestFormProps {
  onSubmit: (
    values: AdminPlatformOwnershipChangeRequestFormValues,
  ) => void | Promise<void>;
  isSubmitting?: boolean;
  className?: string;
}

export function AdminPlatformOwnershipChangeRequestForm({
  onSubmit,
  isSubmitting = false,
  className,
}: AdminPlatformOwnershipChangeRequestFormProps) {
  const [proposedOwnerIdentityPublicId, setProposedOwnerIdentityPublicId] =
    useState('');
  const [reason, setReason] = useState('');
  const [expiresAt, setExpiresAt] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const proposedIdentity = proposedOwnerIdentityPublicId.trim();
    const requestReason = reason.trim();

    if (!proposedIdentity || !requestReason) {
      setFormError('Proposed owner identity and reason are required.');
      return;
    }

    let expiryIso: string | undefined;

    if (expiresAt) {
      const expiryDate = new Date(`${expiresAt}T23:59:59.999`);

      if (Number.isNaN(expiryDate.getTime())) {
        setFormError('Enter a valid expiry date.');
        return;
      }

      if (expiryDate.getTime() <= Date.now()) {
        setFormError('The expiry date must be in the future.');
        return;
      }

      expiryIso = expiryDate.toISOString();
    }

    try {
      await onSubmit({
        proposedOwnerIdentityPublicId: proposedIdentity,
        reason: requestReason,
        ...(expiryIso ? { expiresAt: expiryIso } : {}),
      });
    } catch {
      setFormError(
        'The request could not be submitted. Please review the details and try again.',
      );
    }
  }

  return (
    <Card
      padding="lg"
      className={['min-w-0', className].filter(Boolean).join(' ')}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <h3 className="text-base font-semibold text-[var(--foreground)]">
            Submit ownership change request
          </h3>
          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            Provide the proposed owner identity and explain why the change is
            being requested.
          </p>
        </div>

        <div>
          <label
            htmlFor="proposed-owner-identity"
            className="mb-1.5 block text-sm font-medium text-[var(--foreground)]"
          >
            Proposed owner identity public ID
          </label>

          <input
            id="proposed-owner-identity"
            value={proposedOwnerIdentityPublicId}
            onChange={(event) =>
              setProposedOwnerIdentityPublicId(event.target.value)
            }
            required
            disabled={isSubmitting}
            autoComplete="off"
            placeholder="Enter the identity public ID"
            className="min-h-11 w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--foreground)] outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/10 disabled:opacity-60"
          />
        </div>

        <div>
          <label
            htmlFor="ownership-change-reason"
            className="mb-1.5 block text-sm font-medium text-[var(--foreground)]"
          >
            Reason for the request
          </label>

          <Textarea
            id="ownership-change-reason"
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            required
            disabled={isSubmitting}
            rows={5}
            placeholder="Explain the reason for requesting this ownership change."
          />
        </div>

        <div>
          <label
            htmlFor="ownership-request-expiry"
            className="mb-1.5 block text-sm font-medium text-[var(--foreground)]"
          >
            Expiry date <span className="font-normal text-[var(--foreground-muted)]">(optional)</span>
          </label>

          <input
            id="ownership-request-expiry"
            type="date"
            value={expiresAt}
            min={new Date().toLocaleDateString('en-CA')}
            onChange={(event) => setExpiresAt(event.target.value)}
            disabled={isSubmitting}
            className="min-h-11 w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--foreground)] outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/10 disabled:opacity-60"
          />
        </div>

        {formError && (
          <p role="alert" className="text-sm text-[var(--danger)]">
            {formError}
          </p>
        )}

        <div className="flex justify-end">
          <Button
            type="submit"
            loading={isSubmitting}
            disabled={
              isSubmitting ||
              !proposedOwnerIdentityPublicId.trim() ||
              !reason.trim()
            }
          >
            Submit request
          </Button>
        </div>
      </form>
    </Card>
  );
}
