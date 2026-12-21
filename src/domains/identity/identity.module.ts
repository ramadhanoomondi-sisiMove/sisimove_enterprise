// -----------------------------------------------------------------------------
// Identity — NestJS Module
// -----------------------------------------------------------------------------
//
// Central NestJS module for the Identity bounded context.
//
// Registered capabilities:
//
// - Identity
// - Verification
// - Verification Request
// - Role
// - Permission
// - Role Permission
//
// Responsibilities:
//
// - register Identity presentation controllers;
// - register Identity infrastructure providers;
// - register Identity application command handlers;
// - register Identity application query handlers;
// - expose explicitly approved cross-bounded-context application contracts.
//
// Verification evidence submission coordinates:
//
// - Asset upload through AssetsModule;
// - Verification creation and request submission;
// - Traveller Profile lookup and avatar update through
//   TravellerProfileApplicationModule.
//
// Domain behavior remains inside aggregate roots and entities.
// Application handlers coordinate workflows.
// Persistence remains behind repository contracts.
//
// -----------------------------------------------------------------------------

import { Module } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Infrastructure — Database
// -----------------------------------------------------------------------------

import { PrismaModule } from '../../infrastructure/database/prisma/prisma.module';

// -----------------------------------------------------------------------------
// Assets — Module
// -----------------------------------------------------------------------------

import { AssetsModule } from '../assets/assets.module';

// -----------------------------------------------------------------------------
// Social — Traveller Profile Application Module
// -----------------------------------------------------------------------------

import { TravellerProfileApplicationModule } from '../social/traveller-profile-application.module';
// -----------------------------------------------------------------------------
// Infrastructure — Events
// -----------------------------------------------------------------------------

import { EventRehydratorRegistry } from '../../infrastructure/events/event-rehydrator.registry';

// -----------------------------------------------------------------------------
// Domain — Event Registry
// -----------------------------------------------------------------------------

import { IdentityEventRegistry } from './domain/events/registry/identity-event.registry';
// -----------------------------------------------------------------------------
// Presentation — Controllers
// -----------------------------------------------------------------------------

import {
  IdentitiesController,
  VerificationsController,
  RolesController,
  PermissionsController,
  RolePermissionsController,
} from './presentation/rest/controllers';

// -----------------------------------------------------------------------------
// Infrastructure — Dependency Injection
// -----------------------------------------------------------------------------

import { IDENTITY_PROVIDERS } from './infrastructure/dependency-injection/identity.providers';

// -----------------------------------------------------------------------------
// Application — Tokens
// -----------------------------------------------------------------------------

import { IDENTITY_TOKENS } from './application/identity.tokens';

// -----------------------------------------------------------------------------
// Application — Command Handlers
// -----------------------------------------------------------------------------

import {
  // ===========================================================================
  // Identity
  // ===========================================================================

  CreateIdentityHandler,
  ActivateIdentityHandler,
  SuspendIdentityHandler,
  CloseIdentityHandler,
  ChangeIdentityEmailHandler,
  ChangeIdentityPhoneNumberHandler,
  AssignIdentityRoleHandler,
  RevokeIdentityRoleHandler,

  // ===========================================================================
  // Verification
  // ===========================================================================
  CreateVerificationHandler,
  GrantMemberVerificationHandler,
  GrantDriverVerificationHandler,
  RejectVerificationHandler,
  ReopenVerificationHandler,
  ExpireVerificationHandler,
  RevokeVerificationHandler,

  // ===========================================================================
  // Verification Request
  // ===========================================================================
  SubmitVerificationRequestHandler,
  CreateVerificationRequestHandler,
  ApproveVerificationRequestHandler,
  RejectVerificationRequestHandler,
  CancelVerificationRequestHandler,

  // ===========================================================================
  // Role
  // ===========================================================================
  CreateRoleHandler,
  ActivateRoleHandler,
  DeactivateRoleHandler,

  // ===========================================================================
  // Permission
  // ===========================================================================
  CreatePermissionHandler,
  ActivatePermissionHandler,
  DeactivatePermissionHandler,

  // ===========================================================================
  // Role Permission
  // ===========================================================================
  AssignRolePermissionHandler,
  RevokeRolePermissionHandler,
} from './application/command-handlers';

// -----------------------------------------------------------------------------
// Application — Query Handlers
// -----------------------------------------------------------------------------

import {
  // ===========================================================================
  // Identity
  // ===========================================================================

  GetIdentityHandler,
  GetIdentitiesHandler,
  CountIdentitiesHandler,
  GetIdentityByEmailHandler,
  GetIdentityByPhoneNumberHandler,
  GetIdentityRolesHandler,

  // ===========================================================================
  // Verification
  // ===========================================================================
  GetVerificationHandler,
  GetVerificationByPublicIdHandler,
  GetVerificationReviewQueueHandler,
  GetVerificationRequestsHandler,
  GetVerificationRequestHandler,

  // ===========================================================================
  // Role
  // ===========================================================================
  GetRoleHandler,
  GetRolesHandler,

  // ===========================================================================
  // Permission
  // ===========================================================================
  GetPermissionHandler,
  GetPermissionsHandler,

  // ===========================================================================
  // Role Permission
  // ===========================================================================
  GetRolePermissionHandler,
  GetRolePermissionsHandler,
  CountPendingVerificationsHandler,
} from './application/query-handlers';

// =============================================================================
// Identity Module
// =============================================================================

@Module({
  // ===========================================================================
  // Imports
  // ===========================================================================

  imports: [
    // -------------------------------------------------------------------------
    // Infrastructure — Database
    // -------------------------------------------------------------------------

    PrismaModule,

    // -------------------------------------------------------------------------
    // Assets — Asset Upload Capability
    // -------------------------------------------------------------------------
    //
    // SubmitVerificationRequestHandler consumes the Asset upload application
    // handler exported by AssetsModule.
    //
    // -------------------------------------------------------------------------

    AssetsModule,

    // -------------------------------------------------------------------------
    // Traveller Profile — Shared Application Capabilities
    // -------------------------------------------------------------------------
    //
    // Provides:
    //
    // - TravellerProfileRepository;
    // - GetTravellerProfileByMemberPublicIdQueryHandler;
    // - ChangeTravellerProfileAvatarHandler.
    //
    // These capabilities are owned by the Traveller Profile bounded context.
    // Identity consumes them through their application tokens.
    //
    // IdentityModule deliberately does not import SocialModule.
    //
    // -------------------------------------------------------------------------

    TravellerProfileApplicationModule,
  ],

  // ===========================================================================
  // Controllers
  // ===========================================================================

  controllers: [
    // -------------------------------------------------------------------------
    // Identity
    // -------------------------------------------------------------------------

    IdentitiesController,

    // -------------------------------------------------------------------------
    // Verification
    // -------------------------------------------------------------------------

    VerificationsController,

    // -------------------------------------------------------------------------
    // Role
    // -------------------------------------------------------------------------

    RolesController,

    // -------------------------------------------------------------------------
    // Permission
    // -------------------------------------------------------------------------

    PermissionsController,

    // -------------------------------------------------------------------------
    // Role Permission
    // -------------------------------------------------------------------------

    RolePermissionsController,
  ],

  // ===========================================================================
  // Providers
  // ===========================================================================

  providers: [
    // =========================================================================
    // Infrastructure — Repository and Application Service Providers
    // =========================================================================
    //
    // IDENTITY_PROVIDERS contains:
    //
    // - Identity repository bindings;
    // - Verification repository bindings;
    // - Role repository bindings;
    // - Permission repository bindings;
    // - Role Permission repository bindings;
    // - AuthorizationSnapshotService binding.
    //
    // =========================================================================

    ...IDENTITY_PROVIDERS,

    // =============================================================================
    // Identity Domain Events — Rehydration Registry
    // =============================================================================

    {
      provide: IdentityEventRegistry,
      useFactory: (registry: EventRehydratorRegistry) => {
        const identityEventRegistry = new IdentityEventRegistry();

        registry.register(identityEventRegistry);

        return identityEventRegistry;
      },
      inject: [EventRehydratorRegistry],
    },

    // =========================================================================
    // Identity — Command Handlers
    // =========================================================================

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.CREATE_IDENTITY,
      useClass: CreateIdentityHandler,
    },

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.ACTIVATE_IDENTITY,
      useClass: ActivateIdentityHandler,
    },

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.SUSPEND_IDENTITY,
      useClass: SuspendIdentityHandler,
    },

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.CLOSE_IDENTITY,
      useClass: CloseIdentityHandler,
    },

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.CHANGE_IDENTITY_EMAIL,
      useClass: ChangeIdentityEmailHandler,
    },

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.CHANGE_IDENTITY_PHONE_NUMBER,
      useClass: ChangeIdentityPhoneNumberHandler,
    },

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.ASSIGN_IDENTITY_ROLE,
      useClass: AssignIdentityRoleHandler,
    },

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.REVOKE_IDENTITY_ROLE,
      useClass: RevokeIdentityRoleHandler,
    },

    // =========================================================================
    // Identity — Query Handlers
    // =========================================================================

    {
      provide: IDENTITY_TOKENS.QUERY_HANDLERS.GET_IDENTITIES,
      useClass: GetIdentitiesHandler,
    },

    {
      provide: IDENTITY_TOKENS.QUERY_HANDLERS.COUNT_IDENTITIES,
      useClass: CountIdentitiesHandler,
    },

    {
      provide: IDENTITY_TOKENS.QUERY_HANDLERS.GET_IDENTITY,
      useClass: GetIdentityHandler,
    },

    {
      provide: IDENTITY_TOKENS.QUERY_HANDLERS.GET_IDENTITY_BY_EMAIL,
      useClass: GetIdentityByEmailHandler,
    },

    {
      provide: IDENTITY_TOKENS.QUERY_HANDLERS.GET_IDENTITY_BY_PHONE_NUMBER,
      useClass: GetIdentityByPhoneNumberHandler,
    },

    {
      provide: IDENTITY_TOKENS.QUERY_HANDLERS.GET_IDENTITY_ROLES,
      useClass: GetIdentityRolesHandler,
    },

    // =========================================================================
    // Verification — Command Handlers
    // =========================================================================

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.CREATE_VERIFICATION,
      useClass: CreateVerificationHandler,
    },

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.GRANT_MEMBER_VERIFICATION,
      useClass: GrantMemberVerificationHandler,
    },

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.GRANT_DRIVER_VERIFICATION,
      useClass: GrantDriverVerificationHandler,
    },

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.REJECT_VERIFICATION,
      useClass: RejectVerificationHandler,
    },

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.REOPEN_VERIFICATION,
      useClass: ReopenVerificationHandler,
    },

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.EXPIRE_VERIFICATION,
      useClass: ExpireVerificationHandler,
    },

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.REVOKE_VERIFICATION,
      useClass: RevokeVerificationHandler,
    },

    // =========================================================================
    // Verification — Query Handlers
    // =========================================================================

    {
      provide: IDENTITY_TOKENS.QUERY_HANDLERS.GET_VERIFICATION,
      useClass: GetVerificationHandler,
    },

    {
      provide: IDENTITY_TOKENS.QUERY_HANDLERS.GET_VERIFICATION_BY_PUBLIC_ID,
      useClass: GetVerificationByPublicIdHandler,
    },

    {
      provide: IDENTITY_TOKENS.QUERY_HANDLERS.GET_VERIFICATION_REVIEW_QUEUE,
      useClass: GetVerificationReviewQueueHandler,
    },

    {
      provide: IDENTITY_TOKENS.QUERY_HANDLERS.GET_VERIFICATION_REQUESTS,
      useClass: GetVerificationRequestsHandler,
    },

    {
      provide: IDENTITY_TOKENS.QUERY_HANDLERS.GET_VERIFICATION_REQUEST,
      useClass: GetVerificationRequestHandler,
    },

    // =========================================================================
    // Verification Request — Command Handlers
    // =========================================================================
    //
    // SubmitVerificationRequestHandler coordinates:
    //
    // 1. Asset upload;
    // 2. Verification resolution/creation;
    // 3. Verification request creation;
    // 4. Traveller Profile resolution;
    // 5. Traveller Profile avatar update.
    //
    // The last two operations use application handlers exported by
    // TravellerProfileApplicationModule.
    //
    // =========================================================================

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.SUBMIT_VERIFICATION_REQUEST,
      useClass: SubmitVerificationRequestHandler,
    },

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.CREATE_VERIFICATION_REQUEST,
      useClass: CreateVerificationRequestHandler,
    },

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.APPROVE_VERIFICATION_REQUEST,
      useClass: ApproveVerificationRequestHandler,
    },

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.REJECT_VERIFICATION_REQUEST,
      useClass: RejectVerificationRequestHandler,
    },

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.CANCEL_VERIFICATION_REQUEST,
      useClass: CancelVerificationRequestHandler,
    },

    // =========================================================================
    // Role — Command Handlers
    // =========================================================================

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.CREATE_ROLE,
      useClass: CreateRoleHandler,
    },

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.ACTIVATE_ROLE,
      useClass: ActivateRoleHandler,
    },

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.DEACTIVATE_ROLE,
      useClass: DeactivateRoleHandler,
    },

    // =========================================================================
    // Role — Query Handlers
    // =========================================================================

    {
      provide: IDENTITY_TOKENS.QUERY_HANDLERS.GET_ROLE,
      useClass: GetRoleHandler,
    },

    {
      provide: IDENTITY_TOKENS.QUERY_HANDLERS.GET_ROLES,
      useClass: GetRolesHandler,
    },

    // =========================================================================
    // Permission — Command Handlers
    // =========================================================================

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.CREATE_PERMISSION,
      useClass: CreatePermissionHandler,
    },

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.ACTIVATE_PERMISSION,
      useClass: ActivatePermissionHandler,
    },

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.DEACTIVATE_PERMISSION,
      useClass: DeactivatePermissionHandler,
    },

    // =========================================================================
    // Permission — Query Handlers
    // =========================================================================

    {
      provide: IDENTITY_TOKENS.QUERY_HANDLERS.GET_PERMISSION,
      useClass: GetPermissionHandler,
    },

    {
      provide: IDENTITY_TOKENS.QUERY_HANDLERS.GET_PERMISSIONS,
      useClass: GetPermissionsHandler,
    },

    // =========================================================================
    // Role Permission — Command Handlers
    // =========================================================================

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.ASSIGN_ROLE_PERMISSION,
      useClass: AssignRolePermissionHandler,
    },

    {
      provide: IDENTITY_TOKENS.COMMAND_HANDLERS.REVOKE_ROLE_PERMISSION,
      useClass: RevokeRolePermissionHandler,
    },

    // =========================================================================
    // Role Permission — Query Handlers
    // =========================================================================

    {
      provide: IDENTITY_TOKENS.QUERY_HANDLERS.GET_ROLE_PERMISSION,
      useClass: GetRolePermissionHandler,
    },

    {
      provide: IDENTITY_TOKENS.QUERY_HANDLERS.GET_ROLE_PERMISSIONS,
      useClass: GetRolePermissionsHandler,
    },

    {
      provide: IDENTITY_TOKENS.QUERY_HANDLERS.COUNT_PENDING_VERIFICATIONS,
      useClass: CountPendingVerificationsHandler,
    },
  ],

  // ===========================================================================
  // Exports
  // ===========================================================================

  exports: [
    // -------------------------------------------------------------------------
    // Identity Repository
    // -------------------------------------------------------------------------

    IDENTITY_TOKENS.REPOSITORIES.IDENTITY,

    // -------------------------------------------------------------------------
    // Verification Repository
    // -------------------------------------------------------------------------

    IDENTITY_TOKENS.REPOSITORIES.VERIFICATION,

    // -------------------------------------------------------------------------
    // Role Repository
    // -------------------------------------------------------------------------

    IDENTITY_TOKENS.REPOSITORIES.ROLE,

    // -------------------------------------------------------------------------
    // Permission Repository
    // -------------------------------------------------------------------------

    IDENTITY_TOKENS.REPOSITORIES.PERMISSION,

    // -------------------------------------------------------------------------
    // Role Permission Repository
    // -------------------------------------------------------------------------

    IDENTITY_TOKENS.REPOSITORIES.ROLE_PERMISSION,

    // =========================================================================
    // Authorization Application Service
    // =========================================================================

    IDENTITY_TOKENS.APPLICATION_SERVICES.AUTHORIZATION_SNAPSHOT,

    // =========================================================================
    // Cross-Bounded-Context Application Contracts
    // =========================================================================
    //
    // RegisterUserHandler in AuthModule consumes these contracts during
    // registration orchestration.
    //
    // =========================================================================

    IDENTITY_TOKENS.COMMAND_HANDLERS.CREATE_IDENTITY,
    IDENTITY_TOKENS.COMMAND_HANDLERS.CREATE_VERIFICATION,

    IDENTITY_TOKENS.QUERY_HANDLERS.GET_IDENTITY,
    IDENTITY_TOKENS.QUERY_HANDLERS.GET_VERIFICATION,
  ],
})
export class IdentityModule {}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default IdentityModule;
