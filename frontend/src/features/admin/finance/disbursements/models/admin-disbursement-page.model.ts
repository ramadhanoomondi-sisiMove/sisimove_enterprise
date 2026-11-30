
import type { AdminDisbursement } from './admin-disbursement.model';

/**
 * Backend response for a paginated disbursement collection.
 */
export interface AdminDisbursementPage {
  readonly items: readonly AdminDisbursement[];
  readonly totalItems: number;
}
