
'use client';

import { Button } from '@/components/ui';

import {
  SessionPageContainer,
  SessionControlCenterHeader,
} from '@/components/admin/security/sessions/layout';

import {
  SessionInlineAlert,
} from '@/components/admin/security/sessions/feedback';

interface AdminSessionsErrorProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

export default function AdminSessionsError({
  error,
  reset,
}: AdminSessionsErrorProps) {
  return (
    <SessionPageContainer className="py-6">
      <div className="space-y-6">
        <SessionControlCenterHeader
          title="Session Management"
          description="Manage and monitor authenticated sessions across the sisiMove platform."
        />

        <SessionInlineAlert
          variant="danger"
          title="Unable to load Session Management"
        >
          <div className="space-y-3">
            <p>
              {error.message ||
                'An unexpected error occurred while loading session management.'}
            </p>

            <Button
              size="sm"
              variant="outline"
              onClick={reset}
            >
              Try again
            </Button>
          </div>
        </SessionInlineAlert>
      </div>
    </SessionPageContainer>
  );
}
