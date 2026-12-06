
import { Card, Skeleton } from '@/components/ui';

export interface RoleTableSkeletonProps {
  readonly rows?: number;
}

export function RoleTableSkeleton({
  rows = 5,
}: RoleTableSkeletonProps) {
  return (
    <Card
      padding="md"
      className="overflow-hidden"
    >
      <div
        className="space-y-4"
        role="status"
        aria-label="Loading roles"
        aria-busy="true"
      >
        <div className="grid grid-cols-4 gap-4 border-b border-[var(--border-subtle)] pb-3">
          {Array.from({ length: 4 }, (_, index) => (
            <Skeleton
              key={`role-heading-${index}`}
              className="h-3 w-20"
              radius="sm"
            />
          ))}
        </div>

        {Array.from({ length: rows }, (_, index) => (
          <div
            key={`role-row-${index}`}
            className="grid grid-cols-4 items-center gap-4 border-b border-[var(--border-subtle)] pb-4 last:border-0 last:pb-0"
          >
            <div className="space-y-2">
              <Skeleton className="h-4 w-28" radius="sm" />
              <Skeleton className="h-3 w-20" radius="sm" />
            </div>

            <Skeleton className="h-5 w-24" radius="sm" />
            <Skeleton className="h-5 w-20" radius="sm" />
            <Skeleton className="h-8 w-24" radius="md" />
          </div>
        ))}
      </div>
    </Card>
  );
}
