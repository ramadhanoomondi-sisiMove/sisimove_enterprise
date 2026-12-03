
import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface AuthenticationPageContainerProps {
  readonly children: ReactNode;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AuthenticationPageContainer({
  children,
  className,
}: AuthenticationPageContainerProps) {
  return (
    <main
      className={cn(
        'page-container min-w-0 space-y-6 py-6',
        className,
      )}
    >
      {children}
    </main>
  );
}

export default AuthenticationPageContainer;
