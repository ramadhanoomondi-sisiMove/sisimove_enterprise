
import type { HTMLAttributes, ReactNode } from 'react';

import { Container } from '@/components/ui';

export interface AccountingPageContainerProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  readonly children: ReactNode;
  readonly size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  readonly padded?: boolean;
  readonly spacing?: 'compact' | 'default' | 'comfortable';
}

const spacingClasses = {
  compact: 'space-y-5 py-5',
  default: 'space-y-6 py-6',
  comfortable: 'space-y-8 py-8',
} as const;

export function AccountingPageContainer({
  children,
  size = '2xl',
  padded = true,
  spacing = 'default',
  className,
  ...props
}: AccountingPageContainerProps) {
  return (
    <Container
      size={size}
      padded={padded}
      className={[
        spacingClasses[spacing],
        className,
      ].filter(Boolean).join(' ')}
      {...props}
    >
      {children}
    </Container>
  );
}
