'use client';

import { useState } from 'react';

import {
  Badge,
  Button,
  SuccessModal,
} from '@/components/ui';

export type AccountingOperationFeedbackState =
  | 'success'
  | 'error';

export interface AccountingOperationFeedbackProps {
  readonly state: AccountingOperationFeedbackState;
  readonly message: string;
  readonly operation?: string;
  readonly onDismiss?: () => void;
}

export function AccountingOperationFeedback({
  state,
  message,
  operation,
  onDismiss,
}: AccountingOperationFeedbackProps) {
  const [successOpen, setSuccessOpen] = useState(
    state === 'success',
  );

  if (state === 'success') {
    return (
      <SuccessModal
        open={successOpen}
        title="Operation completed"
        description={message}
        onClose={() => {
          setSuccessOpen(false);
          onDismiss?.();
        }}
      >
        {operation && (
          <Badge variant="success">
            {operation}
          </Badge>
        )}
      </SuccessModal>
    );
  }

  return (
    <div
      role="alert"
      className="flex flex-col gap-3 rounded-[var(--radius-md)] border border-[var(--danger)]/30 bg-[var(--danger-soft)] p-4 sm:flex-row sm:items-start sm:justify-between"
    >
      <div className="min-w-0">
        <p className="text-sm font-semibold text-[var(--danger)]">
          Operation failed
        </p>

        <p className="mt-1 text-sm leading-5 text-[var(--foreground)]">
          {message}
        </p>

        {operation && (
          <p className="mt-2 text-xs text-[var(--foreground-muted)]">
            Operation: {operation}
          </p>
        )}
      </div>

      {onDismiss && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onDismiss}
        >
          Dismiss
        </Button>
      )}
    </div>
  );
}