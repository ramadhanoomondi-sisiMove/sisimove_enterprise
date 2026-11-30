
import type { HTMLAttributes, ReactNode } from 'react';

import { Container } from '@/components/ui';
import { cn } from '@/foundation/utils/cn';

export interface DisbursementPageContainerProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  padded?: boolean;
}

export function DisbursementPageContainer({
  children,
  size = '2xl',
  padded = true,
  className,
  ...props
}: DisbursementPageContainerProps) {
  return (
    <div
      className="min-h-full bg-[var(--background)]"
      {...props}
    >
      <Container
        size={size}
        padded={padded}
        className={cn('space-y-6', className)}
      >
        {children}
      </Container>
    </div>
  );
}

export default DisbursementPageContainer;
