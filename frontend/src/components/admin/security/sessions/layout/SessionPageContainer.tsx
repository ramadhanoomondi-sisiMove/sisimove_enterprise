import type { HTMLAttributes, ReactNode } from 'react';

import { Container } from '@/components/ui';
import { cn } from '@/foundation/utils/cn';

export interface SessionPageContainerProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  readonly children: ReactNode;
  readonly contentClassName?: string;
}

export function SessionPageContainer({
  children,
  className,
  contentClassName,
  ...props
}: SessionPageContainerProps) {
  return (
    <main
      {...props}
      className={cn(
        'page-shell',
        'min-h-screen',
        'bg-[var(--background)]',
        className,
      )}
    >
      <Container
        size="2xl"
        className={cn(
          'py-6',
          'sm:py-8',
          'lg:py-10',
          contentClassName,
        )}
      >
        {children}
      </Container>
    </main>
  );
}