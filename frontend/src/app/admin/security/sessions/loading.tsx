
import {
  SessionPageContainer,
  SessionControlCenterHeader,
} from '@/components/admin/security/sessions/layout';

import {
  SessionTableSkeleton,
} from '@/components/admin/security/sessions/directory';

export default function AdminSessionsLoading() {
  return (
    <SessionPageContainer className="py-6">
      <div className="space-y-6">
        <SessionControlCenterHeader
          title="Session Management"
          description="Loading session security information..."
        />

        <SessionTableSkeleton />
      </div>
    </SessionPageContainer>
  );
}
