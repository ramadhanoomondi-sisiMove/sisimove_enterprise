// -----------------------------------------------------------------------------
// SisiMove — Legal Consent NestJS Module
// -----------------------------------------------------------------------------
//
// Central NestJS module for the Legal Consent bounded context.
//
// Registered capabilities:
//
// - Create Legal Consent Acceptance.
// - Retrieve Legal Consent Acceptance by public ID.
// - Retrieve Identity legal consent acceptance history.
//
// Persistence:
//
// - LegalConsentAcceptance.
//
// The module wires:
//
// - Prisma database module.
// - Infrastructure repository provider.
// - Application command handler.
// - Application query handlers.
//
// Architectural boundaries:
//
// - Domain entities remain independent of Prisma.
// - Application handlers depend on LegalConsentRepository.
// - Infrastructure provides the Prisma implementation.
// - Transaction ownership remains with the calling UnitOfWork.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Module } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Database
// -----------------------------------------------------------------------------

import { PrismaModule } from '../../infrastructure/database/prisma/prisma.module';

// -----------------------------------------------------------------------------
// Application — Tokens
// -----------------------------------------------------------------------------

import { LEGAL_CONSENT_TOKENS } from './application/legal-consent.tokens';

// -----------------------------------------------------------------------------
// Application — Command Handler
// -----------------------------------------------------------------------------

import { CreateLegalConsentAcceptanceHandler } from './application/command-handlers/create-legal-consent-acceptance.handler';

// -----------------------------------------------------------------------------
// Application — Query Handlers
// -----------------------------------------------------------------------------

import { GetLegalConsentAcceptanceByPublicIdHandler } from './application/query-handlers/get-legal-consent-acceptance-by-public-id.handler';

import { GetLegalConsentAcceptancesByIdentityIdHandler } from './application/query-handlers/get-legal-consent-acceptances-by-identity-id.handler';

// -----------------------------------------------------------------------------
// Infrastructure — Repository
// -----------------------------------------------------------------------------

import { PrismaLegalConsentRepository } from './infrastructure/persistence/prisma/repositories/prisma-legal-consent.repository';

// =============================================================================
// Module
// =============================================================================

@Module({
  // ===========================================================================
  // Imports
  // ===========================================================================

  imports: [PrismaModule],

  // ===========================================================================
  // Providers
  // ===========================================================================

  providers: [
    // =========================================================================
    // Infrastructure — Repository
    // =========================================================================

    {
      provide: LEGAL_CONSENT_TOKENS.REPOSITORIES.LEGAL_CONSENT,
      useClass: PrismaLegalConsentRepository,
    },

    // =========================================================================
    // Application — Command Handler
    // =========================================================================

    CreateLegalConsentAcceptanceHandler,

    {
      provide:
        LEGAL_CONSENT_TOKENS.COMMAND_HANDLERS.CREATE_LEGAL_CONSENT_ACCEPTANCE,
      useExisting: CreateLegalConsentAcceptanceHandler,
    },

    // =========================================================================
    // Application — Query Handlers
    // =========================================================================

    GetLegalConsentAcceptanceByPublicIdHandler,

    {
      provide:
        LEGAL_CONSENT_TOKENS.QUERY_HANDLERS
          .GET_LEGAL_CONSENT_ACCEPTANCE_BY_PUBLIC_ID,
      useExisting: GetLegalConsentAcceptanceByPublicIdHandler,
    },

    GetLegalConsentAcceptancesByIdentityIdHandler,

    {
      provide:
        LEGAL_CONSENT_TOKENS.QUERY_HANDLERS
          .GET_LEGAL_CONSENT_ACCEPTANCES_BY_IDENTITY_ID,
      useExisting: GetLegalConsentAcceptancesByIdentityIdHandler,
    },
  ],

  // ===========================================================================
  // Exports
  // ===========================================================================

  exports: [
    // -------------------------------------------------------------------------
    // Repository Contract
    // -------------------------------------------------------------------------

    LEGAL_CONSENT_TOKENS.REPOSITORIES.LEGAL_CONSENT,

    // -------------------------------------------------------------------------
    // Registration Integration
    // -------------------------------------------------------------------------

    CreateLegalConsentAcceptanceHandler,

    LEGAL_CONSENT_TOKENS.COMMAND_HANDLERS.CREATE_LEGAL_CONSENT_ACCEPTANCE,

    // -------------------------------------------------------------------------
    // Query Handlers
    // -------------------------------------------------------------------------

    LEGAL_CONSENT_TOKENS.QUERY_HANDLERS
      .GET_LEGAL_CONSENT_ACCEPTANCE_BY_PUBLIC_ID,

    LEGAL_CONSENT_TOKENS.QUERY_HANDLERS
      .GET_LEGAL_CONSENT_ACCEPTANCES_BY_IDENTITY_ID,
  ],
})
export class LegalConsentModule {}

// =============================================================================
// Default Export
// =============================================================================

export default LegalConsentModule;
