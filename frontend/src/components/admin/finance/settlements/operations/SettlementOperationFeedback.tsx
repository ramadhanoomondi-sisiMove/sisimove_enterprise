
import {
  SettlementInlineAlert,
} from '@/components/admin/finance/settlements';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Operation Feedback
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present operation errors inside a dialog.
// - Keep error presentation consistent across settlement operations.
//
// Architecture:
// - Presentation only.
// - Does not interpret backend error codes or perform retries.
// -----------------------------------------------------------------------------

export interface SettlementOperationFeedbackProps {
  readonly error?: unknown;
  readonly className?: string;
}

export function SettlementOperationFeedback({
  error,
  className,
}: SettlementOperationFeedbackProps) {
  if (!error) {
    return null;
  }

  const message = error instanceof Error
    ? error.message
    : 'The operation could not be completed. Please try again.';

  return (
    <SettlementInlineAlert
      variant="danger"
      title="Operation failed"
      className={className}
    >
      {message}
    </SettlementInlineAlert>
  );
}
