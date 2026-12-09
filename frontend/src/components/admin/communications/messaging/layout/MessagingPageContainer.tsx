
// src/components/admin/messaging/layout/MessagingPageContainer.tsx

import type { HTMLAttributes, ReactNode } from 'react';

import { Container } from '@/components/ui/container';
import { cn } from '@/foundation/utils/cn';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface MessagingPageContainerProps
  extends HTMLAttributes<HTMLElement> {
  /**
   * Messaging page content.
   */
  children: ReactNode;

  /**
   * Optional content rendered above the main page content.
   *
   * Typically used for page-level headers or control-center introductions.
   */
  headerContent?: ReactNode;
}

// -----------------------------------------------------------------------------
// Messaging Page Container
// -----------------------------------------------------------------------------

export function MessagingPageContainer({
  children,
  headerContent,
  className,
  ...props
}: MessagingPageContainerProps) {
  return (
    <main
      {...props}
      className={cn(
        'w-full min-w-0 py-5 sm:py-6',
        className,
      )}
    >
      <Container size="2xl">
        {headerContent && (
          <div className="mb-5 min-w-0">
            {headerContent}
          </div>
        )}

        <div className="min-w-0 space-y-6">
          {children}
        </div>
      </Container>
    </main>
  );
}
