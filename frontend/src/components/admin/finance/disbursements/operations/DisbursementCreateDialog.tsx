'use client';

import { useState } from 'react';

import type {
  CreateAdminDisbursementRequest,
  AdminDisbursementDestinationType,
} from '@/features/admin/finance/disbursements/models';

export interface DisbursementCreateDialogProps {
  readonly open: boolean;
  readonly isSubmitting?: boolean;
  readonly errorMessage?: string;
  readonly onSubmit: (request: CreateAdminDisbursementRequest) => void;
  readonly onClose: () => void;
}

const INITIAL_FORM = {
  sourceAccountPublicId: '',
  destinationType: 'MOBILE_MONEY' as AdminDisbursementDestinationType,
  destinationValue: '',
  amount: '',
  currency: 'KES',
  referenceType: '',
  referencePublicId: '',
};

export function DisbursementCreateDialog({
  open,
  isSubmitting = false,
  errorMessage,
  onSubmit,
  onClose,
}: DisbursementCreateDialogProps) {
  const [form, setForm] = useState(INITIAL_FORM);

  if (!open) {
    return null;
  }

  const updateField = <K extends keyof typeof INITIAL_FORM>(
    field: K,
    value: (typeof INITIAL_FORM)[K],
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleClose = () => {
    if (isSubmitting) {
      return;
    }

    setForm(INITIAL_FORM);
    onClose();
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const amount = Number(form.amount);

    if (
      !form.sourceAccountPublicId.trim() ||
      !form.destinationValue.trim() ||
      !Number.isFinite(amount) ||
      amount <= 0 ||
      !form.currency.trim() ||
      isSubmitting
    ) {
      return;
    }

    onSubmit({
      sourceAccountPublicId: form.sourceAccountPublicId.trim(),
      destinationType: form.destinationType,
      destinationValue: form.destinationValue.trim(),
      amount,
      currency: form.currency.trim().toUpperCase(),
      ...(form.referenceType.trim()
        ? { referenceType: form.referenceType.trim() }
        : {}),
      ...(form.referencePublicId.trim()
        ? { referencePublicId: form.referencePublicId.trim() }
        : {}),
    });
  };

  const inputClassName =
    'w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring disabled:opacity-50';

  const labelClassName =
    'mb-2 block text-sm font-medium text-foreground';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
      <form
        onSubmit={handleSubmit}
        role="dialog"
        aria-modal="true"
        aria-labelledby="disbursement-create-title"
        className="my-auto w-full max-w-2xl rounded-xl border border-border bg-card p-6 shadow-xl"
      >
        <div>
          <h2
            id="disbursement-create-title"
            className="text-lg font-semibold text-foreground"
          >
            Create disbursement
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Enter the source account, recipient destination and amount.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="disbursement-source-account"
              className={labelClassName}
            >
              Source account public ID
            </label>

            <input
              id="disbursement-source-account"
              value={form.sourceAccountPublicId}
              onChange={(event) =>
                updateField('sourceAccountPublicId', event.target.value)
              }
              required
              disabled={isSubmitting}
              className={inputClassName}
              placeholder="Enter source account public ID"
            />
          </div>

          <div>
            <label
              htmlFor="disbursement-destination-type"
              className={labelClassName}
            >
              Destination type
            </label>

            <select
              id="disbursement-destination-type"
              value={form.destinationType}
              onChange={(event) =>
                updateField(
                  'destinationType',
                  event.target.value as AdminDisbursementDestinationType,
                )
              }
              disabled={isSubmitting}
              className={inputClassName}
            >
              <option value="MOBILE_MONEY">Mobile money</option>
              <option value="BANK_ACCOUNT">Bank account</option>
              <option value="OTHER">Other</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="disbursement-destination-value"
              className={labelClassName}
            >
              Destination value
            </label>

            <input
              id="disbursement-destination-value"
              value={form.destinationValue}
              onChange={(event) =>
                updateField('destinationValue', event.target.value)
              }
              required
              disabled={isSubmitting}
              className={inputClassName}
              placeholder="Phone number or account details"
            />
          </div>

          <div>
            <label
              htmlFor="disbursement-amount"
              className={labelClassName}
            >
              Amount
            </label>

            <input
              id="disbursement-amount"
              type="number"
              min="0.01"
              step="0.01"
              value={form.amount}
              onChange={(event) =>
                updateField('amount', event.target.value)
              }
              required
              disabled={isSubmitting}
              className={inputClassName}
              placeholder="0.00"
            />
          </div>

          <div>
            <label
              htmlFor="disbursement-currency"
              className={labelClassName}
            >
              Currency
            </label>

            <input
              id="disbursement-currency"
              value={form.currency}
              onChange={(event) =>
                updateField('currency', event.target.value)
              }
              required
              maxLength={3}
              disabled={isSubmitting}
              className={inputClassName}
              placeholder="KES"
            />
          </div>

          <div>
            <label
              htmlFor="disbursement-reference-type"
              className={labelClassName}
            >
              Reference type <span className="text-muted-foreground">(optional)</span>
            </label>

            <input
              id="disbursement-reference-type"
              value={form.referenceType}
              onChange={(event) =>
                updateField('referenceType', event.target.value)
              }
              disabled={isSubmitting}
              className={inputClassName}
              placeholder="Reference type"
            />
          </div>

          <div>
            <label
              htmlFor="disbursement-reference-id"
              className={labelClassName}
            >
              Reference public ID <span className="text-muted-foreground">(optional)</span>
            </label>

            <input
              id="disbursement-reference-id"
              value={form.referencePublicId}
              onChange={(event) =>
                updateField('referencePublicId', event.target.value)
              }
              disabled={isSubmitting}
              className={inputClassName}
              placeholder="Reference public ID"
            />
          </div>
        </div>

        {errorMessage ? (
          <p
            role="alert"
            className="mt-5 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive"
          >
            {errorMessage}
          </p>
        ) : null}

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleClose}
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-muted disabled:opacity-50"
          >
            Close
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? 'Creating…' : 'Create disbursement'}
          </button>
        </div>
      </form>
    </div>
  );
}