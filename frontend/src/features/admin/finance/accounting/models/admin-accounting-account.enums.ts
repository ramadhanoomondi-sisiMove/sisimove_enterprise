export type AdminAccountingAccountType =
  | 'ASSET'
  | 'LIABILITY'
  | 'EQUITY'
  | 'REVENUE'
  | 'EXPENSE';

export type AdminAccountingAccountStatus =
  | 'ACTIVE'
  | 'INACTIVE'
  | 'CLOSED';

export type AdminAccountingAccountNormalBalance =
  | 'DEBIT'
  | 'CREDIT';

export type AdminAccountingAccountSortField =
  | 'code'
  | 'name'
  | 'type'
  | 'status'
  | 'createdAt'
  | 'updatedAt';