import type { HTMLAttributes, ReactNode } from 'react';

import { Container } from '@/components/ui';
import { cn } from '@/foundation/utils/cn';

export interface OtpChallengePageContainerProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  readonly children: ReactNode;
  readonly size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
}

export function OtpChallengePageContainer({
  children,
  size = '2xl',
  className,
  ...props
}: OtpChallengePageContainerProps) {
  return (
    <Container size={size}>
      <div
        {...props}
        className={cn(
          'flex w-full flex-col gap-6 py-6 sm:gap-8 sm:py-8',
          className,
        )}
      >
        {children}
      </div>
    </Container>
  );
}