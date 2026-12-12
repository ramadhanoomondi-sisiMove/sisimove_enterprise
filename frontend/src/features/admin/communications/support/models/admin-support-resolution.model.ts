// -----------------------------------------------------------------------------
// sisiMove — Admin Support Resolution Model
// -----------------------------------------------------------------------------

// =============================================================================
// Model
// =============================================================================

export interface AdminSupportResolution {
  // Identity

  readonly publicId: string;

  // Resolution

  /**
   * Resolution type returned by the backend.
   *
   * Keep this as string until the exact backend resolution-type
   * enum members have been confirmed.
   */
  readonly type: string;

  readonly summary: string;
  readonly resolvedByPublicId: string;

  // Resolution Lifecycle

  readonly resolvedAt: Date;

  // Audit

  readonly createdAt: Date;
  readonly updatedAt: Date;
}