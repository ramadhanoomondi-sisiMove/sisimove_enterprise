
import type { ButtonHTMLAttributes } from 'react';

import { Button } from '@/components/ui/button';

export interface JourneyMessageSendButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  readonly sending?: boolean;
  readonly disabled?: boolean;
}

export function JourneyMessageSendButton({
  sending = false,
  disabled = false,
  type = 'submit',
  ...props
}: JourneyMessageSendButtonProps) {
  return (
    <Button
      {...props}
      type={type}
      variant="primary"
      size="md"
      loading={sending}
      disabled={disabled || sending}
      aria-label={sending ? 'Sending message' : 'Send message'}
    >
      Send
    </Button>
  );
}

export default JourneyMessageSendButton;
