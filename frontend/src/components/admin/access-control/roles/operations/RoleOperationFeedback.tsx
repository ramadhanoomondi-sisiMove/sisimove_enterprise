
import {
  RoleInlineAlert,
  type RoleInlineAlertVariant,
} from '../feedback/RoleInlineAlert';

export interface RoleOperationFeedbackProps {
  readonly message?: string | null;
  readonly variant?: RoleInlineAlertVariant;
}

export function RoleOperationFeedback({
  message,
  variant = 'error',
}: RoleOperationFeedbackProps) {
  if (!message) {
    return null;
  }

  return (
    <RoleInlineAlert
      message={message}
      variant={variant}
    />
  );
}
