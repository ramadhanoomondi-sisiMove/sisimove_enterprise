
import {
  RolePermissionInlineAlert,
  type RolePermissionInlineAlertVariant,
} from '../feedback';

export interface RolePermissionOperationFeedbackProps {
  readonly message?: string | null;
  readonly variant?: RolePermissionInlineAlertVariant;
  readonly title?: string;
}

export function RolePermissionOperationFeedback({
  message,
  variant = 'error',
  title,
}: RolePermissionOperationFeedbackProps) {
  if (!message) {
    return null;
  }

  return (
    <RolePermissionInlineAlert
      variant={variant}
      title={title}
    >
      {message}
    </RolePermissionInlineAlert>
  );
}
