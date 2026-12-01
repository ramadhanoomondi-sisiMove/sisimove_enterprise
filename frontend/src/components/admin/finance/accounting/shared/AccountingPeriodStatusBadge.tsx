
import {
  AccountingStatusBadge,
  type AccountingStatusBadgeProps,
} from './AccountingStatusBadge';

export type AccountingPeriodStatusBadgeProps = Omit<
  AccountingStatusBadgeProps,
  'tone'
>;

export function AccountingPeriodStatusBadge(
  props: AccountingPeriodStatusBadgeProps,
) {
  return <AccountingStatusBadge {...props} />;
}
