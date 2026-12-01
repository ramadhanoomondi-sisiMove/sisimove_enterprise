import type {
  AdminAccountingAccount,
} from '../models/admin-accounting-account.model';

/**
 * Maps the Accounting Account API response into the frontend model.
 *
 * The backend AccountingAccountResponseMapper is authoritative for:
 * - Account identity.
 * - Account classification.
 * - Hierarchy indicators.
 * - Lifecycle state.
 * - Lifecycle capabilities.
 *
 * This mapper does not calculate lifecycle state or resolve parent accounts.
 */
export class AdminAccountingAccountMapper {
  /**
   * Maps one account response.
   */
  public static fromResponse(
    response: AdminAccountingAccount,
  ): AdminAccountingAccount {
    return {
      publicId: response.publicId,
      code: response.code,
      name: response.name,
      type: response.type,

      hasParentAccount: response.hasParentAccount,
      isRootAccount: response.isRootAccount,

      status: response.status,

      isActive: response.isActive,
      isInactive: response.isInactive,
      isClosed: response.isClosed,
      isUsable: response.isUsable,

      canReceivePostings: response.canReceivePostings,
      canBeModified: response.canBeModified,
      canBeActivated: response.canBeActivated,
      canBeInactivated: response.canBeInactivated,
      canBeClosed: response.canBeClosed,

      createdAt: response.createdAt,
      updatedAt: response.updatedAt,
    };
  }

  /**
   * Maps an account collection.
   */
  public static fromResponses(
    responses: readonly AdminAccountingAccount[],
  ): readonly AdminAccountingAccount[] {
    return responses.map((response) =>
      this.fromResponse(response),
    );
  }
}

export default AdminAccountingAccountMapper;