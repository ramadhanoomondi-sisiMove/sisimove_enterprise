// -----------------------------------------------------------------------------
// sisiMove — Assets Application DI Tokens
// -----------------------------------------------------------------------------
//
// Central dependency-injection tokens for the Asset application layer.
//
// Covers:
// - repositories;
// - application-facing storage and delivery ports;
// - command handlers;
// - query handlers.
//
// -----------------------------------------------------------------------------

export const ASSET_TOKENS = {
  // ===========================================================================
  // Repositories
  // ===========================================================================

  REPOSITORIES: {
    /**
     * Asset aggregate repository.
     *
     * Infrastructure provides the concrete persistence implementation.
     */
    ASSET: Symbol('AssetRepository'),
  } as const,

  // ===========================================================================
  // Application Services / Ports
  // ===========================================================================

  APPLICATION_SERVICES: {
    /**
     * Asset physical-storage abstraction.
     *
     * Used by application handlers to upload and retrieve physical Asset
     * objects without depending on a concrete storage provider.
     */
    ASSET_STORAGE: Symbol('AssetStoragePort'),

    /**
     * Asset delivery abstraction.
     *
     * Resolves consumer-facing URLs for usable Assets.
     *
     * AssetStoragePort handles physical object storage.
     * AssetDeliveryPort handles consumer-facing delivery.
     */
    ASSET_DELIVERY: Symbol('AssetDeliveryPort'),
  } as const,

  // ===========================================================================
  // Command Handlers
  // ===========================================================================

  COMMAND_HANDLERS: {
    /**
     * Creates an Asset aggregate.
     *
     * Establishes Asset metadata and aggregate identity before physical
     * content is uploaded.
     */
    CREATE_ASSET: Symbol('CreateAssetHandler'),

    /**
     * Uploads the physical Asset object through AssetStoragePort.
     *
     * Coordinates the Asset lifecycle:
     * UPLOADING → UPLOADED → READY.
     */
    UPLOAD_ASSET: Symbol('UploadAssetHandler'),

    /**
     * Archives an Asset aggregate.
     *
     * Changes Asset lifecycle state without physically deleting the object.
     */
    ARCHIVE_ASSET: Symbol('ArchiveAssetHandler'),

    /**
     * Deletes an Asset aggregate.
     *
     * Coordinates Asset lifecycle deletion with physical storage removal
     * where required.
     */
    DELETE_ASSET: Symbol('DeleteAssetHandler'),

    /**
     * Changes Asset visibility.
     *
     * Visibility controls whether a usable Asset may be exposed through
     * public delivery or public-reference resolution.
     */
    CHANGE_ASSET_VISIBILITY: Symbol('ChangeAssetVisibilityHandler'),
  } as const,

  // ===========================================================================
  // Query Handlers
  // ===========================================================================

  QUERY_HANDLERS: {
    // =========================================================================
    // Asset
    // =========================================================================

    /**
     * Retrieves an Asset aggregate by public ID.
     */
    GET_ASSET: Symbol('GetAssetHandler'),

    /**
     * Retrieves Assets using general query criteria.
     */
    GET_ASSETS: Symbol('GetAssetsHandler'),

    /**
     * Retrieves an Asset by its physical storage object key.
     */
    GET_ASSET_BY_OBJECT_KEY: Symbol('GetAssetByObjectKeyHandler'),

    /**
     * Retrieves Assets belonging to an Identity.
     */
    GET_ASSETS_BY_OWNER: Symbol('GetAssetsByOwnerHandler'),

    /**
     * Retrieves Assets by category.
     */
    GET_ASSETS_BY_CATEGORY: Symbol('GetAssetsByCategoryHandler'),

    /**
     * Retrieves Assets by lifecycle status.
     */
    GET_ASSETS_BY_STATUS: Symbol('GetAssetsByStatusHandler'),

    /**
     * Checks whether an Asset exists.
     */
    CHECK_ASSET_EXISTS: Symbol('CheckAssetExistsHandler'),

    /**
     * Retrieves physical content for a publicly deliverable Asset.
     */
    GET_PUBLIC_ASSET_CONTENT: Symbol('GetPublicAssetContentHandler'),

    /**
     * Retrieves physical content for a private Asset after the consuming
     * use case has established authorization.
     */
    GET_PRIVATE_ASSET_CONTENT: Symbol('GetPrivateAssetContentHandler'),

    /**
     * Retrieves physical content for an Asset owned by the authenticated
     * Identity.
     *
     * The handler:
     *
     * - resolves the Asset aggregate;
     * - verifies authenticated Identity ownership;
     * - verifies Asset readiness and usability;
     * - retrieves physical content through AssetStoragePort.
     *
     * This capability supports owner-only retrieval of private Assets,
     * including profile photos awaiting verification.
     *
     * HTTP authentication and identity extraction remain controller concerns.
     */
    GET_OWNER_ASSET_CONTENT: Symbol('GetOwnerAssetContentHandler'),

    /**
     * Resolves a public Asset identifier into a consumer-facing URL.
     */
    GET_PUBLIC_ASSET_REFERENCE: Symbol('GetPublicAssetReferenceHandler'),
  } as const,
} as const;

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default ASSET_TOKENS;
