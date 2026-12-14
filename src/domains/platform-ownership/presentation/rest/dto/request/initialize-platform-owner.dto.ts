// -----------------------------------------------------------------------------
// sisiMove — Initialize Platform Owner DTO
// -----------------------------------------------------------------------------
//
// Represents the HTTP request body for initializing platform ownership.
//
// Security:
//
// - The initial owner identity is supplied by protected deployment
//   configuration.
// - Clients cannot nominate or choose the initial platform owner.
// - No ownership identity is accepted from the request body.
//
// -----------------------------------------------------------------------------

export default class InitializePlatformOwnerDto {}
