import {
  Card,
  Skeleton,
} from '@/components/ui';

export interface RoleLoadingStateProps {
  readonly rows?: number;
}

export function RoleLoadingState({
  rows = 5,
}: RoleLoadingStateProps) {
  return (
    <div
      role="status"
      aria-label="Loading roles"
      aria-busy="true"
      className="space-y-3"
    >
      {Array.from({ length: Math.max(1, rows) }, (_, index) => (
        <Card
          key={index}
          padding="md"
          className="flex items-center gap-4"
        >
          <Skeleton className="h-10 w-10 shrink-0" radius="md" />

          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-3 w-1/2" />
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <Skeleton className="h-6 w-16" radius="full" />
            <Skeleton className="h-6 w-20" radius="full" />
          </div>
        </Card>
      ))}
    </div>
  );
}