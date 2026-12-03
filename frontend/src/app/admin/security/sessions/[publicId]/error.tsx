
'use client';

import { Button } from '@/components/ui';

import {
  SessionPageContainer,
  SessionDetailHeader,
} from '@/components/admin/security/sessions/layout';

import {
  SessionInlineAlert,
} from '@/components/admin/security/sessions/feedback';

interface AdminSessionDetailsErrorProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

export default function AdminSessionDetailsError({
  error,
  reset,
}: AdminSessionDetailsErrorProps) {
  return (
    <SessionPageContainer className="py-6">
      <div className="space-y-6">
        <SessionDetailHeader
          title="Session Details"
          description="Review authenticated session information and security activity."
        />

        <SessionInlineAlert
          variant="danger"
          title="Something went wrong"
        >
          <div className="space-y-3">
            <p>
              {error.message ||
                'An unexpected error occurred while loading session details.'}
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
