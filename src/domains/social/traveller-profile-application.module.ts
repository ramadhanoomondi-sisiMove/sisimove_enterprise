import { Module } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Infrastructure
// -----------------------------------------------------------------------------

import { PrismaModule } from '../../infrastructure/database/prisma/prisma.module';

import { travellerProfileProviders } from './infrastructure/dependency-injection/traveller-profile.providers';

// -----------------------------------------------------------------------------
// Application — Command Handlers
// -----------------------------------------------------------------------------

import { ChangeTravellerProfileAvatarHandler } from './application/handlers';

// -----------------------------------------------------------------------------
// Application — Query Handlers
// -----------------------------------------------------------------------------

import { GetTravellerProfileByMemberPublicIdQueryHandler } from './application/query-handlers';

// -----------------------------------------------------------------------------
// Application — Tokens
// -----------------------------------------------------------------------------

import { TRAVELLER_PROFILE_TOKENS } from './application/traveller-profile.tokens';

// =============================================================================
// Traveller Profile Application Module
// =============================================================================

@Module({
  imports: [PrismaModule],

  providers: [
    // Repository
    ...travellerProfileProviders,

    // Avatar command
    {
      provide: TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.CHANGE_AVATAR,
      useClass: ChangeTravellerProfileAvatarHandler,
    },

    // Profile lookup
    {
      provide: TRAVELLER_PROFILE_TOKENS.QUERY_HANDLERS.GET_BY_MEMBER_PUBLIC_ID,
      useClass: GetTravellerProfileByMemberPublicIdQueryHandler,
    },
  ],

  exports: [
    TRAVELLER_PROFILE_TOKENS.REPOSITORY,
    TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.CHANGE_AVATAR,
    TRAVELLER_PROFILE_TOKENS.QUERY_HANDLERS.GET_BY_MEMBER_PUBLIC_ID,
  ],
})
export class TravellerProfileApplicationModule {}

export default TravellerProfileApplicationModule;
