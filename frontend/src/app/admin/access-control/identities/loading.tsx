
import {
  IdentityPageContainer,
} from '@/components/admin/access-control/identities/layout';

import {
  Skeleton,
} from '@/components/ui';

export default function AdminIdentitiesLoading() {
  return (
    <IdentityPageContainer className="py-6">
      <div className="space-y-6" aria-label="Loading identity management">
        {/* Header Skeleton */}

        <div className="space-y-3">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-full max-w-2xl" />
        </div>

        {/* Overview Skeleton */}

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton
              key={index}
              className="h-28 rounded-[var(--radius-lg)]"
            />
          ))}
        </div>

        {/* Directory Skeleton */}

        <div className="space-y-4">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-64 w-full rounded-[var(--radius-lg)]" />
        </div>
      </div>
    </IdentityPageContainer>
  );
}
