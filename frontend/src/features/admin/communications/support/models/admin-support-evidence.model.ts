// -----------------------------------------------------------------------------
// sisiMove — Admin Support Evidence Model
// -----------------------------------------------------------------------------

// =============================================================================
// Model
// =============================================================================

export interface AdminSupportEvidence {
  // Identity

  readonly publicId: string;
  readonly submittedByPublicId: string;

  // Evidence

  readonly assetId: string;
  readonly description: string | undefined;

  // Audit

  readonly createdAt: Date;
}