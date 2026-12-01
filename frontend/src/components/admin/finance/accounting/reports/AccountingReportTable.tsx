
import type { ReactNode } from 'react';

import { AccountingEmptyState } from '../shared/AccountingEmptyState';

export type AccountingReportTableAlignment =
  | 'left'
  | 'center'
  | 'right';

export interface AccountingReportTableColumn<Row> {
  readonly id: string;
  readonly header: ReactNode;
  readonly render: (row: Row, index: number) => ReactNode;
  readonly align?: AccountingReportTableAlignment;
  readonly className?: string;
  readonly headerClassName?: string;
}

export interface AccountingReportTableProps<Row> {
  readonly columns: readonly AccountingReportTableColumn<Row>[];
  readonly rows: readonly Row[];
  readonly getRowKey: (row: Row, index: number) => string;
  readonly emptyTitle?: string;
  readonly emptyDescription?: string;
  readonly minWidth?: string;
  readonly ariaLabel?: string;
  readonly className?: string;
}

function getAlignmentClassName(
  alignment: AccountingReportTableAlignment = 'left',
): string {
  switch (alignment) {
    case 'center':
      return 'text-center';
    case 'right':
      return 'text-right';
    default:
      return 'text-left';
  }
}

export function AccountingReportTable<Row>({
  columns,
  rows,
  getRowKey,
  emptyTitle = 'No report data found',
  emptyDescription = 'There are no records available for the selected report filters.',
  minWidth = '680px',
  ariaLabel = 'Accounting report',
  className,
}: AccountingReportTableProps<Row>) {
  if (rows.length === 0) {
    return (
      <AccountingEmptyState
        title={emptyTitle}
        description={emptyDescription}
        className={className}
      />
    );
  }

  return (
    <div
      className={[
        'w-full overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--border)]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <table
        aria-label={ariaLabel}
        className="w-full divide-y divide-[var(--border)] text-left"
        style={{ minWidth }}
      >
        <thead className="bg-[var(--background-subtle)]">
          <tr>
            {columns.map((column) => (
              <th
                key={column.id}
                scope="col"
                className={[
                  'px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]',
                  getAlignmentClassName(column.align),
                  column.headerClassName,
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-[var(--border)] bg-[var(--surface)]">
          {rows.map((row, index) => (
            <tr
              key={getRowKey(row, index)}
              className="transition-colors hover:bg-[var(--background-subtle)]"
            >
              {columns.map((column) => (
                <td
                  key={column.id}
                  className={[
                    'px-4 py-3',
                    getAlignmentClassName(column.align),
                    column.className,
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {column.render(row, index)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
