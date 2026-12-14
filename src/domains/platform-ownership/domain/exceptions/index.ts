// -----------------------------------------------------------------------------
// Platform Ownership — Domain Exceptions
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Base Exception
// -----------------------------------------------------------------------------

export { PlatformOwnershipException } from './platform-ownership.exception';

// -----------------------------------------------------------------------------
// Platform Owner Exceptions
// -----------------------------------------------------------------------------

export { PlatformOwnerNotFoundException } from './platform-owner-not-found.exception';

export { PlatformOwnerAlreadyInitializedException } from './platform-owner-already-initialized.exception';

export { PlatformOwnerIdentityInvalidException } from './platform-owner-identity-invalid.exception';

export { PlatformOwnerIdentityInactiveException } from './platform-owner-identity-inactive.exception';

export { PlatformOwnerCannotBeRemovedException } from './platform-owner-cannot-be-removed.exception';

export { PlatformOwnerCannotBeReplacedException } from './platform-owner-cannot-be-replaced.exception';

// -----------------------------------------------------------------------------
// Ownership Change Authorization
// -----------------------------------------------------------------------------

export { PlatformOwnershipChangeNotAuthorizedException } from './platform-ownership-change-not-authorized.exception';

// -----------------------------------------------------------------------------
// Ownership Change Request Exceptions
// -----------------------------------------------------------------------------

export { PlatformOwnershipChangeRequestNotFoundException } from './platform-ownership-change-request-not-found.exception';

export { PlatformOwnershipChangeRequestAlreadyExistsException } from './platform-ownership-change-request-already-exists.exception';

export { PlatformOwnershipChangeRequestAlreadyReviewedException } from './platform-ownership-change-request-already-reviewed.exception';

export { PlatformOwnershipChangeRequestExpiredException } from './platform-ownership-change-request-expired.exception';

// -----------------------------------------------------------------------------
// Ownership Lifecycle and Invariant Exceptions
// -----------------------------------------------------------------------------

export { PlatformOwnershipInvalidTransitionException } from './platform-ownership-invalid-transition.exception';

export { PlatformOwnershipInvariantException } from './platform-ownership-invariant.exception';
