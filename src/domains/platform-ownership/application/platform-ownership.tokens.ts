// -----------------------------------------------------------------------------
// Platform Ownership Application Tokens
// -----------------------------------------------------------------------------
//
// Central dependency-injection tokens for the Platform Ownership application
// layer.
//
// Covers:
// - repository
// - provisioner
// - command handlers
// - query handlers
// - application services
//
// Platform ownership is a protected platform-level capability.
// Its dependency-injection tokens are kept separate from ordinary RBAC.
//
// -----------------------------------------------------------------------------

export const PLATFORM_OWNERSHIP_TOKENS = {
  // ===========================================================================
  // Repository
  // ===========================================================================

  REPOSITORY: Symbol('PlatformOwnershipRepository'),

  // ===========================================================================
  // Provisioners
  // ===========================================================================

  PROVISIONERS: {
    PLATFORM_OWNER: Symbol('PlatformOwnerProvisioner'),
  } as const,

  // ===========================================================================
  // Command Handlers
  // ===========================================================================

  COMMAND_HANDLERS: {
    INITIALIZE_OWNER: Symbol('InitializePlatformOwnerHandler'),

    UPDATE_OWNER_IDENTITY: Symbol('UpdatePlatformOwnerIdentityHandler'),

    REQUEST_OWNERSHIP_CHANGE: Symbol('RequestPlatformOwnershipChangeHandler'),

    APPROVE_OWNERSHIP_CHANGE: Symbol('ApprovePlatformOwnershipChangeHandler'),

    REJECT_OWNERSHIP_CHANGE: Symbol('RejectPlatformOwnershipChangeHandler'),

    CANCEL_OWNERSHIP_CHANGE: Symbol('CancelPlatformOwnershipChangeHandler'),

    COMPLETE_OWNERSHIP_TRANSFER: Symbol(
      'CompletePlatformOwnershipTransferHandler',
    ),

    INITIATE_OWNERSHIP_RECOVERY: Symbol(
      'InitiatePlatformOwnershipRecoveryHandler',
    ),

    COMPLETE_OWNERSHIP_RECOVERY: Symbol(
      'CompletePlatformOwnershipRecoveryHandler',
    ),
  } as const,

  // ===========================================================================
  // Query Handlers
  // ===========================================================================

  QUERY_HANDLERS: {
    GET_OWNER: Symbol('GetPlatformOwnerHandler'),

    GET_OWNER_BY_IDENTITY: Symbol('GetPlatformOwnerByIdentityHandler'),

    GET_OWNERSHIP_STATUS: Symbol('GetPlatformOwnershipStatusHandler'),

    GET_CHANGE_REQUEST: Symbol('GetPlatformOwnershipChangeRequestHandler'),

    LIST_CHANGE_REQUESTS: Symbol('ListPlatformOwnershipChangeRequestsHandler'),

    LIST_AUDIT_EVENTS: Symbol('ListPlatformOwnershipAuditEventsHandler'),

    VERIFY_OWNER: Symbol('VerifyPlatformOwnerHandler'),
  } as const,

  // ===========================================================================
  // Application Services
  // ===========================================================================

  SERVICES: {
    OWNER_VERIFICATION: Symbol('PlatformOwnerVerificationService'),

    OWNERSHIP_PROTECTION: Symbol('PlatformOwnershipProtectionService'),
  } as const,
} as const;
