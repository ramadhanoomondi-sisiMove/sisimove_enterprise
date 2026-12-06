
import {
  IdentityPageContainer,
} from '@/components/admin/access-control/identities/layout';

import {
  Skeleton,
} from '@/components/ui';

export default function AdminIdentityDetailsLoading() {
  return (
    <IdentityPageContainer className="py-6">
      <div
        className="space-y-6"
        aria-label="Loading identity details"
      >
        {/* Header Skeleton */}

        <div className="space-y-3">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-full max-w-2xl" />
        </div>

        {/* Identity Detail Panels */}

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton
              key={index}
              className="h-48 rounded-[var(--radius-lg)]"
            />
          ))}
        </div>

        {/* Audit Information */}

        <Skeleton className="h-28 rounded-[var(--radius-lg)]" />
      </div>
    </IdentityPageContainer>
  );
}
