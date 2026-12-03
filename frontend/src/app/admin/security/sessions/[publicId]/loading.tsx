
import {
  SessionPageContainer,
  SessionDetailHeader,
} from '@/components/admin/security/sessions/layout';

import {
  SessionLoadingState,
} from '@/components/admin/security/sessions/shared';

export default function AdminSessionDetailsLoading() {
  return (
    <SessionPageContainer className="py-6">
      <div className="space-y-6">
        <SessionDetailHeader
          title="Session Details"
          description="Loading session information..."
        />

        <SessionLoadingState />
      </div>
    </SessionPageContainer>
  );
}
