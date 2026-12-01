import type {
  AdminAccountingAccountStatus,
  AdminAccountingAccountType,
} from './admin-accounting-account.enums';

export interface AdminAccountingAccountFilters {
  readonly search?: string;

  readonly types?: readonly AdminAccountingAccountType[];

  readonly statuses?: readonly AdminAccountingAccountStatus[];

  readonly rootAccountsOnly?: boolean;

  readonly postingAccountsOnly?: boolean;
}