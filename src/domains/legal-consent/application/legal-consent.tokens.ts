// -----------------------------------------------------------------------------
// SisiMove — Legal Consent Application Tokens
// -----------------------------------------------------------------------------
//
// Defines the application-facing Legal Consent repository contract and
// dependency injection tokens.
//
// Persistence implementations belong to infrastructure.
//
// Application handlers depend on these contracts rather than Prisma.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Domain Entities
// -----------------------------------------------------------------------------

import type { LegalConsentAcceptanceEntity } from '../domain/entities/legal-consent-acceptance.entity';

// -----------------------------------------------------------------------------
// Domain Value Objects
// -----------------------------------------------------------------------------

import type {
  LegalConsentIdentityId,
  LegalConsentPublicId,
} from '../domain/value-objects';

// =============================================================================
// Repository
// =============================================================================

/**
 * Repository contract for Legal Consent Acceptance operations.
 *
 * Responsibilities:
 *
 * - persist a Legal Consent Acceptance;
 * - retrieve an acceptance by public ID;
 * - retrieve acceptance history for an Identity.
 *
 * The implementation is responsible for persistence and entity mapping.
 */
export interface LegalConsentRepository {
  // ===========================================================================
  // Write Operations
  // ===========================================================================

  save(
    acceptance: LegalConsentAcceptanceEntity,
  ): Promise<LegalConsentAcceptanceEntity>;

  // ===========================================================================
  // Read Operations
  // ===========================================================================

  findByPublicId(
    publicId: LegalConsentPublicId,
  ): Promise<LegalConsentAcceptanceEntity | null>;

  findByIdentityId(
    identityId: LegalConsentIdentityId,
  ): Promise<LegalConsentAcceptanceEntity[]>;
}

// =============================================================================
// Dependency Injection Tokens
// =============================================================================

export const LEGAL_CONSENT_TOKENS = {
  // ===========================================================================
  // Repositories
  // ===========================================================================

  REPOSITORIES: {
    LEGAL_CONSENT: Symbol('LegalConsentRepository'),
  },

  // ===========================================================================
  // Command Handlers
  // ===========================================================================

  COMMAND_HANDLERS: {
    CREATE_LEGAL_CONSENT_ACCEPTANCE: Symbol(
      'CreateLegalConsentAcceptanceHandler',
    ),
  },

  // ===========================================================================
  // Query Handlers
  // ===========================================================================

  QUERY_HANDLERS: {
    GET_LEGAL_CONSENT_ACCEPTANCE_BY_PUBLIC_ID: Symbol(
      'GetLegalConsentAcceptanceByPublicIdHandler',
    ),

    GET_LEGAL_CONSENT_ACCEPTANCES_BY_IDENTITY_ID: Symbol(
      'GetLegalConsentAcceptancesByIdentityIdHandler',
    ),
  },
} as const;
