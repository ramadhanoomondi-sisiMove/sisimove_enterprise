
import type { HTMLAttributes, ReactNode } from 'react';

import { Container } from '@/components/ui';
import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface RecoveryPageContainerProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  readonly children: ReactNode;
  readonly size?: 'lg' | 'xl' | '2xl' | 'full';
}

// =============================================================================
// Component
// =============================================================================

export function RecoveryPageContainer({
  children,
  size = '2xl',
  className,
  ...props
}: RecoveryPageContainerProps) {
  return (
    <main
      {...props}
      className={cn(
        'min-w-0',
        'py-6',
        'sm:py-8',
        className,
      )}
    >
      <Container size={size}>
        <div className="flex min-w-0 flex-col gap-6">
          {children}
        </div>
      </Container>
    </main>
  );
}
