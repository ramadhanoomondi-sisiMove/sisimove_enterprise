// -----------------------------------------------------------------------------
// SisiMove — Platform Ownership Configuration
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Provide protected configuration for Platform Ownership.
// - Define the designated initial Platform Owner identity.
// - Validate required configuration during application startup.
// - Keep ownership bootstrap configuration outside ordinary API requests.
//
// Security:
// - INITIAL_PLATFORM_OWNER_IDENTITY_PUBLIC_ID must be supplied through a
//   protected deployment environment.
// - Do not expose this configuration through public REST endpoints.
// - Do not allow ordinary administrators to modify this configuration.
//
// This class does not initialize, replace, or transfer platform ownership.
// Those operations belong to the application and domain layers.
// -----------------------------------------------------------------------------

import { Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Configuration
// -----------------------------------------------------------------------------

@Injectable()
export class PlatformOwnershipConfiguration {
  private readonly _initialOwnerIdentityPublicId: string;

  public constructor() {
    const configuredIdentity =
      process.env.INITIAL_PLATFORM_OWNER_IDENTITY_PUBLIC_ID?.trim();

    if (!configuredIdentity) {
      throw new Error(
        'Missing required environment variable: ' +
          'INITIAL_PLATFORM_OWNER_IDENTITY_PUBLIC_ID.',
      );
    }

    if (!/^ID-[A-Z0-9]+$/.test(configuredIdentity)) {
      throw new Error(
        'INITIAL_PLATFORM_OWNER_IDENTITY_PUBLIC_ID must be a valid ' +
          'Identity Public ID using the ID- prefix.',
      );
    }

    this._initialOwnerIdentityPublicId = configuredIdentity;
  }

  // ===========================================================================
  // Initial Platform Owner
  // ===========================================================================

  public get initialOwnerIdentityPublicId(): string {
    return this._initialOwnerIdentityPublicId;
  }
}
