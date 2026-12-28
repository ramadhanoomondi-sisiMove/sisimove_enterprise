
import type { HTMLAttributes } from 'react';

import { Card } from '@/components/ui';
import { cn } from '@/foundation/utils/cn';

export interface JourneyConversationGuidanceProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  readonly title?: string;
}

export function JourneyConversationGuidance({
  title = 'Welcome to the journey conversation',
  className,
  ...props
}: JourneyConversationGuidanceProps) {
  return (
    <Card
      variant="muted"
      padding="md"
      className={cn('w-full', className)}
    >
      <div {...props} className="space-y-3">
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          {title}
        </h3>

        <div className="space-y-2 text-sm leading-relaxed text-[var(--foreground-muted)]">
          <p>
            Welcome everyone!
          </p>

          <p>
            Thank you for choosing to travel with us. This group is here
            to help us communicate, share important journey updates, and
            make our trip as smooth and comfortable as possible.
          </p>

          <p>
            Please feel free to ask questions, share relevant information,
            and treat everyone with kindness and respect.
          </p>

          <p>
            We appreciate your trust. Looking forward to a pleasant
            journey together!
          </p>
        </div>
      </div>
    </Card>
  );
}

export default JourneyConversationGuidance;
