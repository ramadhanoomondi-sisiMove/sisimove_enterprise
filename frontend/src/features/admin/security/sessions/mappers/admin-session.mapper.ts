
// -----------------------------------------------------------------------------
// sisiMove Admin — Session Mapper
// -----------------------------------------------------------------------------
//
// Maps Session models into frontend Session models.
//
// Mapping principles:
//
// - Accept the canonical AdminSession model.
// - Preserve the backend response contract.
// - Preserve ISO-8601 date strings.
// - Preserve optional fields without inventing defaults.
// - Never expose refreshTokenHash or internal persistence identifiers.
// - Keep mapping structural and deterministic.
// - Do not duplicate API payload validation.
// - Do not calculate Session lifecycle state.
// - Do not implement business rules.
// - Do not resolve Identity or Device references.
// - Do not map Authentication, Device, Recovery, or OTP Challenge state.
//
// The API layer owns HTTP communication and response typing.
// This mapper owns the canonical Session model mapping boundary.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Models
// -----------------------------------------------------------------------------

import type {
  AdminSession,
} from '../models/admin-session.model';

// =============================================================================
// Mapper
// =============================================================================

export class AdminSessionMapper {
  // ===========================================================================
  // Single Session
  // ===========================================================================

  /**
   * Maps a Session API model into the canonical frontend model.
   *
   * The API response and frontend model currently share the same contract.
   * Therefore, mapping is a structural copy rather than field-by-field
   * reconstruction.
   */
  public static toModel(
    session: AdminSession,
  ): AdminSession {
    return {
      ...session,
    };
  }

  // ===========================================================================
  // Multiple Sessions
  // ===========================================================================

  /**
   * Maps a collection of Session records.
   *
   * Uses toModel() as the single canonical mapping implementation.
   */
  public static toModels(
    sessions: readonly AdminSession[],
  ): AdminSession[] {
    return sessions.map((session) =>
      this.toModel(session),
    );
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminSessionMapper;
