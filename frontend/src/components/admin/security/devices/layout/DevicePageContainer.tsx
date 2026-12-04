import type {
  HTMLAttributes,
  ReactNode,
} from 'react';

import { Container } from '@/components/ui';
import { cn } from '@/foundation/utils/cn';

export interface DevicePageContainerProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  readonly children: ReactNode;
  readonly size?: 'lg' | 'xl' | '2xl' | 'full';
  readonly spacing?: 'compact' | 'normal' | 'relaxed';
}

const spacingClasses = {
  compact: 'space-y-5',
  normal: 'space-y-6',
  relaxed: 'space-y-8',
} satisfies Record<
  NonNullable<DevicePageContainerProps['spacing']>,
  string
>;

export function DevicePageContainer({
  children,
  size = '2xl',
  spacing = 'normal',
  className,
  ...props
}: DevicePageContainerProps) {
  return (
    <main
      {...props}
      className={cn(
        'w-full',
        'py-6',
        'sm:py-8',
        className,
      )}
    >
      <Container
        size={size}
        className={cn(spacingClasses[spacing])}
      >
        {children}
      </Container>
    </main>
  );
}