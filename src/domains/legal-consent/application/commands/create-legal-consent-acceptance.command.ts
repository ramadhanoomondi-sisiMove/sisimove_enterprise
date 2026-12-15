// -----------------------------------------------------------------------------
// SisiMove — Create Legal Consent Acceptance Command
// -----------------------------------------------------------------------------
//
// Application command for recording an Identity's acceptance of:
//
// - Terms and Conditions;
// - Privacy Policy.
//
// One command represents acceptance of both legal documents.
//
// The command does NOT:
//
// - determine the current document versions;
// - validate registration credentials;
// - create an Identity;
// - access Prisma;
// - persist records directly;
// - assign MEMBER or DRIVER roles.
//
// Document versions are supplied by trusted backend configuration.
//
// The command handler orchestrates acceptance creation and persistence.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { Command } from '../../../../foundation/kernel/application/command';

// -----------------------------------------------------------------------------
// Domain Value Objects
// -----------------------------------------------------------------------------

import type {
  LegalConsentIdentityId,
  LegalConsentTermsVersion,
  LegalConsentPrivacyPolicyVersion,
  LegalConsentAcceptedAt,
} from '../../domain/value-objects';

// =============================================================================
// Command
// =============================================================================

export class CreateLegalConsentAcceptanceCommand extends Command {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    /**
     * Internal database identifier of the Identity accepting the documents.
     *
     * Corresponds to Identity.id.
     */
    public readonly identityId: LegalConsentIdentityId,

    /**
     * Backend-controlled Terms and Conditions version.
     */
    public readonly termsVersion: LegalConsentTermsVersion,

    /**
     * Backend-controlled Privacy Policy version.
     */
    public readonly privacyPolicyVersion: LegalConsentPrivacyPolicyVersion,

    /**
     * Optional authoritative acceptance timestamp.
     *
     * When omitted, the handler creates the timestamp.
     */
    public readonly acceptedAt?: LegalConsentAcceptedAt,

    /**
     * IP address associated with the acceptance request.
     */
    public readonly ipAddress?: string,

    /**
     * User agent associated with the acceptance request.
     */
    public readonly userAgent?: string,
  ) {
    super();
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default CreateLegalConsentAcceptanceCommand;
