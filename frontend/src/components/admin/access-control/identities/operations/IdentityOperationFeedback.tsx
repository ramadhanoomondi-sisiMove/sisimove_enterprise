import { Badge } from '@/components/ui';

import { IdentityInlineAlert } from '../feedback';

export type IdentityOperationState =
  | 'idle'
  | 'pending'
  | 'success'
  | 'error';

export interface IdentityOperationFeedbackProps {
  state: IdentityOperationState;
  successMessage?: string;
  errorMessage?: string;
}

export function IdentityOperationFeedback({
  state,
  successMessage,
  errorMessage,
}: IdentityOperationFeedbackProps) {
  if (state === 'idle') {
    return null;
  }

  if (state === 'pending') {
    return (
      <Badge variant="brand">
        Operation in progress
      </Badge>
    );
  }

  if (state === 'success') {
    return (
      <IdentityInlineAlert variant="success">
        {successMessage ?? 'Operation completed successfully.'}
      </IdentityInlineAlert>
    );
  }

  return (
    <IdentityInlineAlert
      variant="error"
      title="Operation failed"
    >
      {errorMessage ?? 'The operation could not be completed.'}
    </IdentityInlineAlert>
  );
}