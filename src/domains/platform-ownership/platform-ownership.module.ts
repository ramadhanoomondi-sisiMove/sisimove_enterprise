// -----------------------------------------------------------------------------
// sisiMove — Platform Ownership NestJS Module
// -----------------------------------------------------------------------------
//
// Central NestJS module for the Platform Ownership bounded context.
//
// Registered capabilities:
//
// - Platform Owner
// - Platform Ownership Change Requests
// - Platform Ownership Audit Events
// - Platform Owner Verification
// - Platform Ownership Protection
// - Protected Ownership Transfer and Recovery Application Workflows
//
// The module wires:
//
// - REST controllers;
// - infrastructure dependency-injection providers;
// - application command handlers;
// - application query handlers;
// - application services;
// - platform owner provisioning;
// - dependency-injection tokens.
//
// Architectural boundaries:
//
// - Domain behavior remains inside aggregate roots and entities.
// - Application handlers coordinate use cases and enforce authorization.
// - Persistence remains behind domain repository contracts.
// - Infrastructure providers bind repository contracts to implementations.
// - Exceptional ownership transfer and recovery are not exposed through
//   the ordinary PlatformOwnershipController.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Module } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Bounded Context Modules
// -----------------------------------------------------------------------------

import { IdentityModule } from '../identity/identity.module';

import { PrismaModule } from '../../infrastructure/database/prisma/prisma.module';

// -----------------------------------------------------------------------------
// Presentation — Controllers
// -----------------------------------------------------------------------------

import { PlatformOwnershipController } from './presentation/rest/controllers/platform-ownership.controller';

// -----------------------------------------------------------------------------
// Application — Tokens
// -----------------------------------------------------------------------------

import { PLATFORM_OWNERSHIP_TOKENS } from './application/platform-ownership.tokens';

// -----------------------------------------------------------------------------
// Application — Provisioners
// -----------------------------------------------------------------------------

import { PlatformOwnerProvisioner } from './application/provisioners/platform-owner-provisioner';

import { PlatformOwnershipConfiguration } from './configuration/platform-ownership.configuration';

// -----------------------------------------------------------------------------
// Application — Services
// -----------------------------------------------------------------------------

import {
  PlatformOwnerVerificationService,
  PlatformOwnershipProtectionService,
} from './application/services';

// -----------------------------------------------------------------------------
// Application — Command Handlers
// -----------------------------------------------------------------------------

import {
  InitializePlatformOwnerHandler,
  RequestPlatformOwnershipChangeHandler,
  ApprovePlatformOwnershipChangeHandler,
  RejectPlatformOwnershipChangeHandler,
  CancelPlatformOwnershipChangeHandler,
  CompletePlatformOwnershipTransferHandler,
  InitiatePlatformOwnershipRecoveryHandler,
  CompletePlatformOwnershipRecoveryHandler,
} from './application/command-handlers';

// -----------------------------------------------------------------------------
// Application — Query Handlers
// -----------------------------------------------------------------------------

import {
  GetPlatformOwnerHandler,
  GetPlatformOwnerByIdentityHandler,
  GetPlatformOwnershipStatusHandler,
  GetPlatformOwnershipChangeRequestHandler,
  ListPlatformOwnershipChangeRequestsHandler,
  ListPlatformOwnershipAuditEventsHandler,
  VerifyPlatformOwnerHandler,
} from './application/query-handlers';

// -----------------------------------------------------------------------------
// Infrastructure — Dependency Injection Providers
// -----------------------------------------------------------------------------

import { PLATFORM_OWNERSHIP_PROVIDERS } from './infrastructure/providers/platform-ownership.providers';

// =============================================================================
// Module
// =============================================================================

@Module({
  // ===========================================================================
  // Imports
  // ===========================================================================

  imports: [
    // -------------------------------------------------------------------------
    // Identity
    // -------------------------------------------------------------------------

    IdentityModule,

    // -------------------------------------------------------------------------
    // Database
    // -------------------------------------------------------------------------

    PrismaModule,
  ],

  // ===========================================================================
  // Controllers
  // ===========================================================================

  controllers: [PlatformOwnershipController],

  // ===========================================================================
  // Providers
  // ===========================================================================

  providers: [
    // =========================================================================
    // Infrastructure — Dependency Injection
    // =========================================================================

    // Binds PlatformOwnershipRepository to its Prisma implementation.
    //
    // The module does not depend directly on Prisma repository classes.

    ...PLATFORM_OWNERSHIP_PROVIDERS,

    PlatformOwnershipConfiguration,

    // =========================================================================
    // Application — Platform Owner Provisioning
    // =========================================================================

    {
      provide: PLATFORM_OWNERSHIP_TOKENS.PROVISIONERS.PLATFORM_OWNER,
      useClass: PlatformOwnerProvisioner,
    },

    // =========================================================================
    // Application — Services
    // =========================================================================

    {
      provide: PLATFORM_OWNERSHIP_TOKENS.SERVICES.OWNER_VERIFICATION,
      useClass: PlatformOwnerVerificationService,
    },

    {
      provide: PLATFORM_OWNERSHIP_TOKENS.SERVICES.OWNERSHIP_PROTECTION,
      useClass: PlatformOwnershipProtectionService,
    },

    // =========================================================================
    // Application — Command Handlers
    // =========================================================================

    // -------------------------------------------------------------------------
    // Platform Owner Initialization
    // -------------------------------------------------------------------------

    {
      provide: PLATFORM_OWNERSHIP_TOKENS.COMMAND_HANDLERS.INITIALIZE_OWNER,
      useClass: InitializePlatformOwnerHandler,
    },

    // -------------------------------------------------------------------------
    // Ownership Change Request
    // -------------------------------------------------------------------------

    {
      provide:
        PLATFORM_OWNERSHIP_TOKENS.COMMAND_HANDLERS.REQUEST_OWNERSHIP_CHANGE,
      useClass: RequestPlatformOwnershipChangeHandler,
    },

    // -------------------------------------------------------------------------
    // Ownership Change Review
    // -------------------------------------------------------------------------

    {
      provide:
        PLATFORM_OWNERSHIP_TOKENS.COMMAND_HANDLERS.APPROVE_OWNERSHIP_CHANGE,
      useClass: ApprovePlatformOwnershipChangeHandler,
    },

    {
      provide:
        PLATFORM_OWNERSHIP_TOKENS.COMMAND_HANDLERS.REJECT_OWNERSHIP_CHANGE,
      useClass: RejectPlatformOwnershipChangeHandler,
    },

    {
      provide:
        PLATFORM_OWNERSHIP_TOKENS.COMMAND_HANDLERS.CANCEL_OWNERSHIP_CHANGE,
      useClass: CancelPlatformOwnershipChangeHandler,
    },

    // -------------------------------------------------------------------------
    // Exceptional Ownership Transfer
    // -------------------------------------------------------------------------

    {
      provide:
        PLATFORM_OWNERSHIP_TOKENS.COMMAND_HANDLERS.COMPLETE_OWNERSHIP_TRANSFER,
      useClass: CompletePlatformOwnershipTransferHandler,
    },

    // -------------------------------------------------------------------------
    // Exceptional Ownership Recovery
    // -------------------------------------------------------------------------

    {
      provide:
        PLATFORM_OWNERSHIP_TOKENS.COMMAND_HANDLERS.INITIATE_OWNERSHIP_RECOVERY,
      useClass: InitiatePlatformOwnershipRecoveryHandler,
    },

    {
      provide:
        PLATFORM_OWNERSHIP_TOKENS.COMMAND_HANDLERS.COMPLETE_OWNERSHIP_RECOVERY,
      useClass: CompletePlatformOwnershipRecoveryHandler,
    },

    // =========================================================================
    // Application — Query Handlers
    // =========================================================================

    // -------------------------------------------------------------------------
    // Platform Owner
    // -------------------------------------------------------------------------

    {
      provide: PLATFORM_OWNERSHIP_TOKENS.QUERY_HANDLERS.GET_OWNER,
      useClass: GetPlatformOwnerHandler,
    },

    {
      provide: PLATFORM_OWNERSHIP_TOKENS.QUERY_HANDLERS.GET_OWNER_BY_IDENTITY,
      useClass: GetPlatformOwnerByIdentityHandler,
    },

    // -------------------------------------------------------------------------
    // Ownership Status
    // -------------------------------------------------------------------------

    {
      provide: PLATFORM_OWNERSHIP_TOKENS.QUERY_HANDLERS.GET_OWNERSHIP_STATUS,
      useClass: GetPlatformOwnershipStatusHandler,
    },

    // -------------------------------------------------------------------------
    // Ownership Change Requests
    // -------------------------------------------------------------------------

    {
      provide: PLATFORM_OWNERSHIP_TOKENS.QUERY_HANDLERS.GET_CHANGE_REQUEST,
      useClass: GetPlatformOwnershipChangeRequestHandler,
    },

    {
      provide: PLATFORM_OWNERSHIP_TOKENS.QUERY_HANDLERS.LIST_CHANGE_REQUESTS,
      useClass: ListPlatformOwnershipChangeRequestsHandler,
    },

    // -------------------------------------------------------------------------
    // Ownership Audit Events
    // -------------------------------------------------------------------------

    {
      provide: PLATFORM_OWNERSHIP_TOKENS.QUERY_HANDLERS.LIST_AUDIT_EVENTS,
      useClass: ListPlatformOwnershipAuditEventsHandler,
    },

    // -------------------------------------------------------------------------
    // Platform Owner Verification
    // -------------------------------------------------------------------------

    {
      provide: PLATFORM_OWNERSHIP_TOKENS.QUERY_HANDLERS.VERIFY_OWNER,
      useClass: VerifyPlatformOwnerHandler,
    },
  ],

  // ===========================================================================
  // Exports
  // ===========================================================================

  exports: [
    // -------------------------------------------------------------------------
    // Repository Contract
    // -------------------------------------------------------------------------

    PLATFORM_OWNERSHIP_TOKENS.REPOSITORY,

    // -------------------------------------------------------------------------
    // Platform Owner Verification
    // -------------------------------------------------------------------------

    PLATFORM_OWNERSHIP_TOKENS.SERVICES.OWNER_VERIFICATION,

    // -------------------------------------------------------------------------
    // Platform Ownership Protection
    // -------------------------------------------------------------------------

    PLATFORM_OWNERSHIP_TOKENS.SERVICES.OWNERSHIP_PROTECTION,

    // -------------------------------------------------------------------------
    // Platform Owner Provisioning
    // -------------------------------------------------------------------------

    PLATFORM_OWNERSHIP_TOKENS.PROVISIONERS.PLATFORM_OWNER,
  ],
})
export class PlatformOwnershipModule {}

// =============================================================================
// Default Export
// =============================================================================

export default PlatformOwnershipModule;
