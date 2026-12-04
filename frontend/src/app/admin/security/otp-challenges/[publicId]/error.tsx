
'use client';

import { Button } from '@/components/ui';

import {
  OtpChallengeDetailHeader,
  OtpChallengePageContainer,
} from '@/components/admin/security/otp-challenges/layout';

import { OtpChallengeInlineAlert } from '@/components/admin/security/otp-challenges/feedback';

interface AdminOtpChallengeDetailsErrorProps {
  readonly error: Error & {
    digest?: string;
  };
  readonly reset: () => void;
}

export default function AdminOtpChallengeDetailsError({
  error,
  reset,
}: AdminOtpChallengeDetailsErrorProps) {
  return (
    <OtpChallengePageContainer className="py-6">
      <div className="space-y-6">
        <OtpChallengeDetailHeader
          title="OTP Challenge Details"
          description="An unexpected error occurred while displaying OTP challenge information."
        />

        <OtpChallengeInlineAlert
          variant="danger"
          title="Unable to display OTP challenge"
        >
          <div className="space-y-3">
            <p>
              {error.message ||
                'Something went wrong while displaying this OTP challenge. Please try again.'}
            </p>

            <Button
              size="sm"
              variant="outline"
              onClick={reset}
            >
              Try again
            </Button>

            {error.digest && (
              <p className="text-xs text-[var(--foreground-muted)]">
                Error reference: {error.digest}
              </p>
            )}
          </div>
        </OtpChallengeInlineAlert>
      </div>
    </OtpChallengePageContainer>
  );
}
