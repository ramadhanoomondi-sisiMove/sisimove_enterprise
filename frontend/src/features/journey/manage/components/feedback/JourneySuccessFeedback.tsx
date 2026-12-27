
import {
  JourneyInlineAlert,
} from './JourneyInlineAlert';

export interface JourneySuccessFeedbackProps {
  readonly message: string;
  readonly title?: string;
  readonly className?: string;
  readonly onDismiss?: () => void;
}

export function JourneySuccessFeedback({
  message,
  title = 'Successful',
  className,
  onDismiss,
}: JourneySuccessFeedbackProps) {
  return (
    <JourneyInlineAlert
      variant="success"
      title={title}
      className={className}
      onDismiss={onDismiss}
    >
      {message}
    </JourneyInlineAlert>
  );
}
