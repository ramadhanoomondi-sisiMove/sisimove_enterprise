import {
  PermissionInlineAlert,
  type PermissionInlineAlertVariant,
} from '../feedback/PermissionInlineAlert';

export interface PermissionOperationFeedbackProps {
  message?: string | null;
  variant?: PermissionInlineAlertVariant;
}

export function PermissionOperationFeedback({
  message,
  variant = 'error',
}: PermissionOperationFeedbackProps) {
  if (!message) {
    return null;
  }

  return (
    <PermissionInlineAlert
      variant={variant}
      message={message}
    />
  );
}