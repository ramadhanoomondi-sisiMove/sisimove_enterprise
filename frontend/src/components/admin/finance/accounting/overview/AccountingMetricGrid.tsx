import type { ReactNode } from 'react';

export interface AccountingMetricGridProps {
  readonly children: ReactNode;
  readonly columns?: 2 | 3 | 4;
  readonly className?: string;
}

const columnClasses: Record<NonNullable<AccountingMetricGridProps['columns']>, string> = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 xl:grid-cols-3',
  4: 'sm:grid-cols-2 xl:grid-cols-4',
};

export function AccountingMetricGrid({
  children,
  columns = 4,
  className = '',
}: AccountingMetricGridProps) {
  return (
    <div
      className={[
        'grid grid-cols-1 gap-4',
        columnClasses[columns],
        className,
      ].join(' ')}
    >
      {children}
    </div>
  );
}