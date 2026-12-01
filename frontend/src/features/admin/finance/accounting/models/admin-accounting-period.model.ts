import type {
  AdminAccountingPeriodStatus,
} from './admin-accounting-period.enums';

/**
 * Mirrors AccountingPeriodResponseMapper.
 */
export interface AdminAccountingPeriod {
  readonly publicId: string;

  readonly name: string;

  readonly startsAt: string;

  readonly endsAt: string;

  readonly status: AdminAccountingPeriodStatus;

  readonly isOpen: boolean;

  readonly isClosed: boolean;

  readonly isUsable: boolean;

  readonly canBeModified: boolean;

  readonly canBeClosed: boolean;

  readonly canAcceptJournals: boolean;

  readonly closedAt?: string;

  readonly createdAt: string;

  readonly updatedAt: string;
}