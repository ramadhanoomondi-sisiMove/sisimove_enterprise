import type {
  AdminAccountingAccountStatus,
  AdminAccountingAccountType,
} from './admin-accounting-account.enums';

/**
 * Mirrors AccountingAccountResponseMapper.
 *
 * Parent identity is intentionally absent from the reviewed API contract.
 */
export interface AdminAccountingAccount {
  readonly publicId: string;
  readonly code: string;
  readonly name: string;
  readonly type: AdminAccountingAccountType;

  readonly hasParentAccount: boolean;
  readonly isRootAccount: boolean;

  readonly status: AdminAccountingAccountStatus;

  readonly isActive: boolean;
  readonly isInactive: boolean;
  readonly isClosed: boolean;
  readonly isUsable: boolean;

  readonly canReceivePostings: boolean;
  readonly canBeModified: boolean;
  readonly canBeActivated: boolean;
  readonly canBeInactivated: boolean;
  readonly canBeClosed: boolean;

  readonly createdAt: string;
  readonly updatedAt: string;
}