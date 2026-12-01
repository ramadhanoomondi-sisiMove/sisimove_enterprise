import { Skeleton } from '@/components/ui';

interface Props {
  readonly rows?: number;
}

export function AccountingJournalTableSkeleton({
  rows = 6,
}: Props) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="grid grid-cols-2 gap-3 rounded-lg border border-[var(--border)] p-4 md:grid-cols-6"
        >
          {Array.from({ length: 6 }).map((__, cellIndex) => (
            <Skeleton
              key={cellIndex}
              className="h-5 w-full"
            />
          ))}
        </div>
      ))}
    </div>
  );
}