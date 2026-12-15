import { PublicEntityId } from '../../../../foundation/kernel/domain/public-entity-id';

// -----------------------------------------------------------------------------
// Legal Consent Public ID
// -----------------------------------------------------------------------------

/**
 * Public identifier of a Legal Consent Acceptance.
 *
 * This identifier corresponds to LegalConsentAcceptance.publicId.
 *
 * It is distinct from the internal database ID and is safe to expose
 * through application-facing interfaces.
 */
export class LegalConsentPublicId extends PublicEntityId {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(value: string) {
    super(value, 'LCA');
  }
}
