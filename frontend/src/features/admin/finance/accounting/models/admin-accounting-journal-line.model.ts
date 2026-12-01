import type {
  AdminAccountingCurrency,
} from './admin-accounting.enums';

import type {
  AdminAccountingJournalLineType,
} from './admin-accounting-journal.enums';

/**
 * Mirrors the reviewed journal-line mapper.
 *
 * IMPORTANT:
 * accountId is currently an internal ID in the API contract.
 * Do not use it as a public route identity.
 *
 * The backend response contract should eventually expose accountPublicId
 * and, ideally, account code and name through a suitable read projection.
 */
export interface AdminAccountingJournalLine {
  readonly publicId: string;

  readonly accountId: string;

  readonly type: AdminAccountingJournalLineType;

  readonly isDebit: boolean;

  readonly isCredit: boolean;

  readonly amount: number;

  readonly isZero: boolean;

  readonly isPositive: boolean;

  readonly currency: AdminAccountingCurrency;

  readonly isKes: boolean;

  readonly description?: string;

  readonly hasDescription: boolean;

  readonly createdAt: string;

  readonly updatedAt: string;
}