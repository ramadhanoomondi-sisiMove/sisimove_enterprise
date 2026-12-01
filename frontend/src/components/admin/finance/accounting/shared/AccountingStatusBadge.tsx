
import { Badge, type BadgeVariant } from '@/components/ui';

export type AccountingBadgeTone =
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'neutral';

export interface AccountingStatusBadgeProps {
  readonly status: string;
  readonly label?: string;
  readonly tone?: AccountingBadgeTone;
  readonly className?: string;
}

const statusToneMap: Record<string, AccountingBadgeTone> = {
  ACTIVE: 'success',
  OPEN: 'success',
  POSTED: 'success',
  COMPLETED: 'success',

  DRAFT: 'warning',
  PENDING: 'warning',
  PROCESSING: 'warning',

  FAILED: 'danger',
  REJECTED: 'danger',

  INACTIVE: 'neutral',
  CLOSED: 'neutral',
  REVERSED: 'info',
  CANCELLED: 'neutral',
};

const badgeVariantMap: Record<AccountingBadgeTone, BadgeVariant> = {
  success: 'success',
  warning: 'warning',
  danger: 'danger',
  info: 'brand',
  neutral: 'default',
};

function formatStatusLabel(status: string): string {
  return status
    .trim()
    .replaceAll('_', ' ')
    .toLowerCase()
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

export function AccountingStatusBadge({
  status,
  label,
  tone,
  className,
}: AccountingStatusBadgeProps) {
  const normalizedStatus = status.trim().toUpperCase();

  return (
    <Badge
      variant={badgeVariantMap[
        tone ?? statusToneMap[normalizedStatus] ?? 'neutral'
      ]}
      size="sm"
      className={className}
    >
      {label ?? formatStatusLabel(status)}
    </Badge>
  );
}
