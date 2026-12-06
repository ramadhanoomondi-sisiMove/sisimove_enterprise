
import {
  OtpChallengeDetailHeader,
  OtpChallengePageContainer,
} from '@/components/admin/security/otp-challenges/layout';

import { OtpChallengeLoadingState } from '@/components/admin/security/otp-challenges/shared';

export default function AdminOtpChallengeDetailsLoading() {
  return (
    <OtpChallengePageContainer className="py-6">
      <div className="space-y-6">
        <OtpChallengeDetailHeader
          title="OTP Challenge Details"
          description="Loading OTP challenge information..."
        />

        <OtpChallengeLoadingState />
      </div>
    </OtpChallengePageContainer>
  );
}
