import type {
  AdminAccountingPeriod,
} from '../models/admin-accounting-period.model';

/**
 * Maps Accounting Period API responses into frontend models.
 *
 * The backend AccountingPeriodResponseMapper is authoritative
 * for period lifecycle and journal-acceptance capabilities.
 *
 * Closed periods are terminal in the reviewed domain contract.
 * This mapper does not introduce a reopen capability.
 */
export class AdminAccountingPeriodMapper {
  /**
   * Maps one period response.
   */
  public static fromResponse(
    response: AdminAccountingPeriod,
  ): AdminAccountingPeriod {
    return {
      publicId: response.publicId,

      name: response.name,

      startsAt: response.startsAt,
      endsAt: response.endsAt,

      status: response.status,

      isOpen: response.isOpen,
      isClosed: response.isClosed,
      isUsable: response.isUsable,

      canBeModified: response.canBeModified,
      canBeClosed: response.canBeClosed,
      canAcceptJournals: response.canAcceptJournals,

      closedAt: response.closedAt,

      createdAt: response.createdAt,
      updatedAt: response.updatedAt,
    };
  }

  /**
   * Maps a period collection.
   */
  public static fromResponses(
    responses: readonly AdminAccountingPeriod[],
  ): readonly AdminAccountingPeriod[] {
    return responses.map((response) =>
      this.fromResponse(response),
    );
  }
}

export default AdminAccountingPeriodMapper;