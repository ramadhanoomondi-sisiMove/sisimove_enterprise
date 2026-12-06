
import {
  Card,
  Skeleton,
} from '@/components/ui';

export interface RolePermissionTableSkeletonProps {
  readonly rows?: number;
}

export function RolePermissionTableSkeleton({
  rows = 5,
}: RolePermissionTableSkeletonProps) {
  return (
    <Card padding="md" className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <Skeleton className="h-5 w-48" />
        <Skeleton className="h-4 w-28" />
      </div>

      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, index) => (
          <div
            key={index}
            className="grid grid-cols-3 gap-4 border-b border-[var(--border-subtle)] pb-3 last:border-0"
          >
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-full" />
          </div>
        ))}
      </div>
    </Card>
  );
}
