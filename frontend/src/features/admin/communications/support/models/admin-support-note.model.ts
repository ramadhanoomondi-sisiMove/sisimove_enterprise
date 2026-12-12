// -----------------------------------------------------------------------------
// sisiMove — Admin Support Note Model
// -----------------------------------------------------------------------------

// =============================================================================
// Model
// =============================================================================

export interface AdminSupportNote {
  // Identity

  readonly publicId: string;
  readonly authorPublicId: string;

  // Note

  readonly content: string;

  // Audit

  readonly createdAt: Date;
  readonly updatedAt: Date;
}