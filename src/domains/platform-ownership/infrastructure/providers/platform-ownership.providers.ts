// -----------------------------------------------------------------------------
// Platform Ownership — Dependency Injection Providers
// -----------------------------------------------------------------------------
//
// Infrastructure dependency-injection providers for the Platform Ownership
// domain.
//
// The application layer depends on the PlatformOwnershipRepository contract.
//
// This provider binds that domain repository abstraction to the concrete
// Prisma implementation.
//
// Command and query handlers are intentionally registered separately in the
// PlatformOwnershipModule.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import type { Provider } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Application — Tokens
// -----------------------------------------------------------------------------

import { PLATFORM_OWNERSHIP_TOKENS } from '../../application/platform-ownership.tokens';

// -----------------------------------------------------------------------------
// Infrastructure — Repository
// -----------------------------------------------------------------------------

import { PrismaPlatformOwnershipRepository } from '../persistence/prisma/repositories/prisma-platform-ownership.repository';

// -----------------------------------------------------------------------------
// Providers
// -----------------------------------------------------------------------------

/**
 * Dependency-injection providers for the Platform Ownership domain.
 *
 * Infrastructure is responsible for binding the PlatformOwnershipRepository
 * abstraction to its concrete Prisma implementation.
 *
 * The repository remains the infrastructure dependency exposed through the
 * Platform Ownership application boundary.
 */
export const PLATFORM_OWNERSHIP_PROVIDERS: Provider[] = [
  // ===========================================================================
  // Repository
  // ===========================================================================

  {
    provide: PLATFORM_OWNERSHIP_TOKENS.REPOSITORY,
    useClass: PrismaPlatformOwnershipRepository,
  },
];
