// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Mapper
// -----------------------------------------------------------------------------
//
// Maps Authentication API models into frontend Authentication models.
//
// Mapping principles:
//
// - Accept the canonical AdminAuthentication model.
// - Preserve the backend response contract.
// - Preserve ISO-8601 date strings.
// - Preserve optional fields without inventing defaults.
// - Never expose passwordHash or internal persistence identifiers.
// - Keep mapping structural and deterministic.
// - Do not duplicate API payload validation.
// - Do not calculate Authentication lifecycle state.
// - Do not implement business rules.
// - Do not resolve Identity references.
// - Do not map Session, Device, Recovery, or OTP Challenge state.
//
// The API layer owns HTTP communication and response typing.
// This mapper owns the canonical Authentication model mapping boundary.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Models
// -----------------------------------------------------------------------------

import type {
  AdminAuthentication,
} from '../models/admin-authentication.model';

import type {
  AdminAuthenticationPage,
} from '../models/admin-authentication-page.model';

// =============================================================================
// Mapper
// =============================================================================

export class AdminAuthenticationMapper {
  // ===========================================================================
  // Single Authentication
  // ===========================================================================

  /**
   * Maps an Authentication API model into the canonical frontend model.
   *
   * The API response and frontend model currently share the same contract.
   * Therefore, mapping is a structural copy rather than field-by-field
   * reconstruction.
   */
  public static toModel(
    authentication: AdminAuthentication,
  ): AdminAuthentication {
    return {
      ...authentication,
    };
  }

  // ===========================================================================
  // Multiple Authentications
  // ===========================================================================

  /**
   * Maps a collection of Authentication records.
   *
   * Uses toModel() as the single canonical mapping implementation.
   */
  public static toModels(
    authentications: readonly AdminAuthentication[],
  ): AdminAuthentication[] {
    return authentications.map((authentication) =>
      this.toModel(authentication),
    );
  }

  // ===========================================================================
  // Paginated Authentications
  // ===========================================================================

  /**
   * Maps a paginated Authentication result.
   *
   * Record mapping is delegated to toModels().
   * Pagination metadata is preserved without recalculation.
   */
  public static toPage(
    page: AdminAuthenticationPage<AdminAuthentication>,
  ): AdminAuthenticationPage<AdminAuthentication> {
    return {
      items: this.toModels(page.items),

      pageInfo: {
        ...page.pageInfo,
      },
    };
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminAuthenticationMapper;