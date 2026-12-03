
import { AuthenticationPageContainer } from '@/components/admin/security/authentications/layout';

import { AuthenticationLoadingState } from '@/components/admin/security/authentications/shared/AuthenticationLoadingState';

export default function AuthenticationDetailsLoading() {
  return (
    <AuthenticationPageContainer className="py-6">
      <div className="space-y-6">
        <AuthenticationLoadingState
          label="Loading authentication details..."
        />
      </div>
    </AuthenticationPageContainer>
  );
}
