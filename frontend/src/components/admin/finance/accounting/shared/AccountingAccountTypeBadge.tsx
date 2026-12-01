
import { Badge } from '@/components/ui';

export type AccountingAccountType =
  | 'ASSET'
  | 'LIABILITY'
  | 'EQUITY'
  | 'REVENUE'
  | 'EXPENSE';

export interface AccountingAccountTypeBadgeProps {
  readonly type: AccountingAccountType | string;
  readonly className?: string;
}

const accountTypePresentation: Record<
  AccountingAccountType,
  {
    readonly label: string;
    readonly variant: 'brand' | 'success' | 'warning' | 'danger' | 'default';
  }
> = {
  ASSET: { label: 'Asset', variant: 'success' },
  LIABILITY: { label: 'Liability', variant: 'warning' },
  EQUITY: { label: 'Equity', variant: 'brand' },
  REVENUE: { label: 'Revenue', variant: 'success' },
  EXPENSE: { label: 'Expense', variant: 'danger' },
};

export function AccountingAccountTypeBadge({
  type,
  className,
}: AccountingAccountTypeBadgeProps) {
  const normalizedType = type.trim().toUpperCase();
  const presentation =
    accountTypePresentation[normalizedType as AccountingAccountType];

  return (
    <Badge
      variant={presentation?.variant ?? 'default'}
      size="sm"
      className={className}
    >
      {presentation?.label ??
        normalizedType.replaceAll('_', ' ')}
    </Badge>
  );
}
