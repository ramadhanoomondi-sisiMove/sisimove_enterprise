import {
  Card,
  Skeleton,
} from '@/components/ui';

export interface RolePermissionLoadingStateProps {
  rows?: number;
}

export function RolePermissionLoadingState({
  rows = 5,
}: RolePermissionLoadingStateProps) {
  return (
    <Card padding="md">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-9 w-28" />
        </div>

        {Array.from({ length: rows }).map((_, index) => (
          <div
            key={index}
            className="grid grid-cols-1 gap-3 border-t border-[var(--border-subtle)] pt-4 sm:grid-cols-3"
          >
            <Skeleton className="h-5 w-36" />
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-5 w-28" />
          </div>
        ))}
      </div>
    </Card>
  );
}