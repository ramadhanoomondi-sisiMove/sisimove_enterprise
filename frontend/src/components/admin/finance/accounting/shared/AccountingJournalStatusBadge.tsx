
import {
  AccountingStatusBadge,
  type AccountingStatusBadgeProps,
} from './AccountingStatusBadge';

export type AccountingJournalStatusBadgeProps = Omit<
  AccountingStatusBadgeProps,
  'tone'
>;

export function AccountingJournalStatusBadge(
  props: AccountingJournalStatusBadgeProps,
) {
  return <AccountingStatusBadge {...props} />;
}
