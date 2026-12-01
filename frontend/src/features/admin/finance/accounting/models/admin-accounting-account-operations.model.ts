import type {
  AdminAccountingAccountType,
} from './admin-accounting-account.enums';

export interface AdminAccountingCreateAccountInput {
  readonly code: string;

  readonly name: string;

  readonly type: AdminAccountingAccountType;

  readonly parentAccountPublicId?: string;
}

export interface AdminAccountingUpdateAccountInput {
  readonly name?: string;
}

export type AdminAccountingAccountOperation =
  | 'create'
  | 'update'
  | 'activate'
  | 'inactivate'
  | 'close';