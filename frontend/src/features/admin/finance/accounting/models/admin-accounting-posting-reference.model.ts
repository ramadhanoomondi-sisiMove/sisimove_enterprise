/**
 * Source identity attached to a journal posting reference.
 */
export interface AdminAccountingPostingReference {
  readonly publicId: string;

  readonly sourceType: string;

  readonly sourcePublicId: string;

  readonly createdAt: string;

  readonly updatedAt: string;
}