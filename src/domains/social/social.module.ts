import { Module } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Domains
// -----------------------------------------------------------------------------

import { IdentityModule } from '../identity/identity.module';

// -----------------------------------------------------------------------------
// Traveller Profile — Shared Application Module
// -----------------------------------------------------------------------------

import { TravellerProfileApplicationModule } from './traveller-profile-application.module';

// -----------------------------------------------------------------------------
// Presentation
// -----------------------------------------------------------------------------

import { TravellerProfileController } from './presentation/rest/controllers';

// -----------------------------------------------------------------------------
// Application — Command Handlers
// -----------------------------------------------------------------------------

import {
  CreateTravellerProfileHandler,
  ChangeTravellerProfileHandleHandler,
  ChangeTravellerProfileBioHandler,
  ChangeTravellerProfileCountryHandler,
  ChangeTravellerProfileStatusHandler,
  ChangeTravellerProfileVisibilityHandler,
  CreateTravellerProfilePreferencesHandler,
  ChangeTravellerProfilePreferencesHandler,
  RemoveTravellerProfilePreferencesHandler,
  AddTravellerProfileCorridorHandler,
  UpdateTravellerProfileCorridorHandler,
  RemoveTravellerProfileCorridorHandler,
  SetTravellerProfilePrimaryCorridorHandler,
  ClearTravellerProfilePrimaryCorridorHandler,
} from './application/handlers';

// -----------------------------------------------------------------------------
// Application — Query Handlers
// -----------------------------------------------------------------------------

import {
  GetTravellerProfileQueryHandler,
  GetTravellerProfileByPublicIdQueryHandler,
  GetPublicTravellerByMemberQueryHandler,
  GetPublicTravellerByHandleQueryHandler,
  GetTravellerProfileByHandleQueryHandler,
  GetTravellerProfilePreferencesQueryHandler,
  GetTravellerProfileCorridorQueryHandler,
  GetTravellerProfileCorridorsQueryHandler,
  GetTravellerProfilePrimaryCorridorQueryHandler,
} from './application/query-handlers';

// -----------------------------------------------------------------------------
// Application — Tokens
// -----------------------------------------------------------------------------

import { TRAVELLER_PROFILE_TOKENS } from './application/traveller-profile.tokens';

// =============================================================================
// Social Module
// =============================================================================

@Module({
  // ===========================================================================
  // Imports
  // ===========================================================================

  imports: [
    // -------------------------------------------------------------------------
    // Identity
    // -------------------------------------------------------------------------
    //
    // Provides the authentication and authorization infrastructure consumed by
    // the Traveller Profile REST controller.
    //
    // - JwtAuthGuard
    // - PermissionsGuard
    // - Identity application capabilities
    //
    // -------------------------------------------------------------------------

    IdentityModule,

    // -------------------------------------------------------------------------
    // Traveller Profile Application
    // -------------------------------------------------------------------------
    //
    // Provides shared Traveller Profile application capabilities:
    //
    // - TravellerProfileRepository
    // - ChangeTravellerProfileAvatarHandler
    // - GetTravellerProfileByMemberPublicIdQueryHandler
    //
    // These providers are owned by TravellerProfileApplicationModule and are
    // not registered again in this module.
    //
    // -------------------------------------------------------------------------

    TravellerProfileApplicationModule,
  ],

  // ===========================================================================
  // Controllers
  // ===========================================================================

  controllers: [TravellerProfileController],

  // ===========================================================================
  // Providers
  // ===========================================================================

  providers: [
    // =========================================================================
    // Traveller Profile — Command Handlers
    // =========================================================================

    {
      provide: TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.CREATE,
      useClass: CreateTravellerProfileHandler,
    },

    {
      provide: TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.CHANGE_HANDLE,
      useClass: ChangeTravellerProfileHandleHandler,
    },

    {
      provide: TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.CHANGE_BIO,
      useClass: ChangeTravellerProfileBioHandler,
    },

    // -------------------------------------------------------------------------
    // CHANGE_AVATAR is registered by TravellerProfileApplicationModule.
    // -------------------------------------------------------------------------

    {
      provide: TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.CHANGE_COUNTRY,
      useClass: ChangeTravellerProfileCountryHandler,
    },

    {
      provide: TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.CHANGE_STATUS,
      useClass: ChangeTravellerProfileStatusHandler,
    },

    {
      provide: TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.CHANGE_VISIBILITY,
      useClass: ChangeTravellerProfileVisibilityHandler,
    },

    // =========================================================================
    // Traveller Profile Preferences — Command Handlers
    // =========================================================================

    {
      provide: TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.CREATE_PREFERENCES,
      useClass: CreateTravellerProfilePreferencesHandler,
    },

    {
      provide: TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.CHANGE_PREFERENCES,
      useClass: ChangeTravellerProfilePreferencesHandler,
    },

    {
      provide: TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.REMOVE_PREFERENCES,
      useClass: RemoveTravellerProfilePreferencesHandler,
    },

    // =========================================================================
    // Traveller Profile Corridor — Command Handlers
    // =========================================================================

    {
      provide: TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.ADD_CORRIDOR,
      useClass: AddTravellerProfileCorridorHandler,
    },

    {
      provide: TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.UPDATE_CORRIDOR,
      useClass: UpdateTravellerProfileCorridorHandler,
    },

    {
      provide: TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.REMOVE_CORRIDOR,
      useClass: RemoveTravellerProfileCorridorHandler,
    },

    {
      provide: TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.SET_PRIMARY_CORRIDOR,
      useClass: SetTravellerProfilePrimaryCorridorHandler,
    },

    {
      provide: TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.CLEAR_PRIMARY_CORRIDOR,
      useClass: ClearTravellerProfilePrimaryCorridorHandler,
    },

    // =========================================================================
    // Traveller Profile — Query Handlers
    // =========================================================================

    {
      provide: TRAVELLER_PROFILE_TOKENS.QUERY_HANDLERS.GET,
      useClass: GetTravellerProfileQueryHandler,
    },

    {
      provide: TRAVELLER_PROFILE_TOKENS.QUERY_HANDLERS.GET_BY_PUBLIC_ID,
      useClass: GetTravellerProfileByPublicIdQueryHandler,
    },

    // -------------------------------------------------------------------------
    // GET_BY_MEMBER_PUBLIC_ID is registered by
    // TravellerProfileApplicationModule.
    // -------------------------------------------------------------------------

    // =========================================================================
    // Public Traveller Profile — Query Handlers
    // =========================================================================
    //
    // These handlers expose reduced, visibility-safe public representations.
    // They remain separate from the broad Traveller Profile query handlers.
    //
    // =========================================================================

    {
      provide:
        TRAVELLER_PROFILE_TOKENS.QUERY_HANDLERS.GET_PUBLIC_BY_MEMBER_PUBLIC_ID,
      useClass: GetPublicTravellerByMemberQueryHandler,
    },

    {
      provide: TRAVELLER_PROFILE_TOKENS.QUERY_HANDLERS.GET_PUBLIC_BY_HANDLE,
      useClass: GetPublicTravellerByHandleQueryHandler,
    },

    // =========================================================================
    // Broad Traveller Profile — Query Handlers
    // =========================================================================

    {
      provide: TRAVELLER_PROFILE_TOKENS.QUERY_HANDLERS.GET_BY_HANDLE,
      useClass: GetTravellerProfileByHandleQueryHandler,
    },

    // =========================================================================
    // Traveller Profile Preferences — Query Handlers
    // =========================================================================

    {
      provide: TRAVELLER_PROFILE_TOKENS.QUERY_HANDLERS.GET_PREFERENCES,
      useClass: GetTravellerProfilePreferencesQueryHandler,
    },

    // =========================================================================
    // Traveller Profile Corridor — Query Handlers
    // =========================================================================

    {
      provide: TRAVELLER_PROFILE_TOKENS.QUERY_HANDLERS.GET_CORRIDOR,
      useClass: GetTravellerProfileCorridorQueryHandler,
    },

    {
      provide: TRAVELLER_PROFILE_TOKENS.QUERY_HANDLERS.GET_CORRIDORS,
      useClass: GetTravellerProfileCorridorsQueryHandler,
    },

    {
      provide: TRAVELLER_PROFILE_TOKENS.QUERY_HANDLERS.GET_PRIMARY_CORRIDOR,
      useClass: GetTravellerProfilePrimaryCorridorQueryHandler,
    },
  ],

  // ===========================================================================
  // Exports
  // ===========================================================================

  exports: [
    // =========================================================================
    // Shared Traveller Profile Application Capabilities
    // =========================================================================
    //
    // Re-export the shared module so consumers importing SocialModule can
    // access its exported repository and application handler tokens.
    //
    // The shared module remains the sole registration owner of these providers.
    //
    // =========================================================================

    TravellerProfileApplicationModule,

    // =========================================================================
    // Traveller Profile — Command Handlers
    // =========================================================================

    TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.CREATE,
    TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.CHANGE_HANDLE,
    TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.CHANGE_BIO,
    TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.CHANGE_COUNTRY,
    TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.CHANGE_STATUS,
    TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.CHANGE_VISIBILITY,

    // =========================================================================
    // Traveller Profile Preferences — Command Handlers
    // =========================================================================

    TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.CREATE_PREFERENCES,
    TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.CHANGE_PREFERENCES,
    TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.REMOVE_PREFERENCES,

    // =========================================================================
    // Traveller Profile Corridor — Command Handlers
    // =========================================================================

    TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.ADD_CORRIDOR,
    TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.UPDATE_CORRIDOR,
    TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.REMOVE_CORRIDOR,
    TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.SET_PRIMARY_CORRIDOR,
    TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.CLEAR_PRIMARY_CORRIDOR,

    // =========================================================================
    // Traveller Profile — Query Handlers
    // =========================================================================

    TRAVELLER_PROFILE_TOKENS.QUERY_HANDLERS.GET,
    TRAVELLER_PROFILE_TOKENS.QUERY_HANDLERS.GET_BY_PUBLIC_ID,

    // =========================================================================
    // Public Traveller Profile — Query Handlers
    // =========================================================================

    TRAVELLER_PROFILE_TOKENS.QUERY_HANDLERS.GET_PUBLIC_BY_MEMBER_PUBLIC_ID,
    TRAVELLER_PROFILE_TOKENS.QUERY_HANDLERS.GET_PUBLIC_BY_HANDLE,

    // =========================================================================
    // Broad Traveller Profile — Query Handlers
    // =========================================================================

    TRAVELLER_PROFILE_TOKENS.QUERY_HANDLERS.GET_BY_HANDLE,

    // =========================================================================
    // Traveller Profile Preferences — Query Handlers
    // =========================================================================

    TRAVELLER_PROFILE_TOKENS.QUERY_HANDLERS.GET_PREFERENCES,

    // =========================================================================
    // Traveller Profile Corridor — Query Handlers
    // =========================================================================

    TRAVELLER_PROFILE_TOKENS.QUERY_HANDLERS.GET_CORRIDOR,
    TRAVELLER_PROFILE_TOKENS.QUERY_HANDLERS.GET_CORRIDORS,
    TRAVELLER_PROFILE_TOKENS.QUERY_HANDLERS.GET_PRIMARY_CORRIDOR,
  ],
})
export class SocialModule {}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default SocialModule;
