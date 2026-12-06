import {
  formatDate,
  formatDateTime,
} from '@/foundation/formatters/date';

export interface RolePermissionDateProps {
  value?: string | Date | null;
  showTime?: boolean;
  className?: string;
}

export function RolePermissionDate({
  value,
  showTime = false,
  className,
}: RolePermissionDateProps) {
  if (!value) {
    return <span className={className}>—</span>;
  }

  const date = value instanceof Date
    ? value
    : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return <span className={className}>—</span>;
  }

  return (
    <time
      dateTime={date.toISOString()}
      className={className}
    >
      {showTime
        ? formatDateTime(date)
        : formatDate(date)}
    </time>
  );
}