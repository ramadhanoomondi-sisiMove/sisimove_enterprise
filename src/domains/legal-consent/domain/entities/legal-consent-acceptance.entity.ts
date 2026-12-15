// -----------------------------------------------------------------------------
// Legal Consent — Legal Consent Acceptance Entity
// -----------------------------------------------------------------------------
//
// Represents the acceptance of SisiMove Terms and Conditions and Privacy
// Policy by an Identity.
//
// Responsibilities:
//
// - Maintain the internal legal consent acceptance identity.
// - Maintain the public legal consent acceptance identity.
// - Maintain the associated Identity database identifier.
// - Maintain the accepted Terms version.
// - Maintain the accepted Privacy Policy version.
// - Maintain the authoritative acceptance timestamp.
// - Maintain optional acceptance request metadata.
// - Enforce entity-level legal consent invariants.
//
// This entity does NOT:
//
// - access Prisma;
// - access repositories;
// - create or modify persisted records;
// - determine current legal document versions;
// - perform registration orchestration;
// - assign MEMBER or DRIVER roles;
// - perform authorization.
//
// Persistence belongs to infrastructure.
//
// Registration orchestration belongs to the application layer.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { Entity } from '../../../../foundation/kernel/domain/entity';

import { UniqueEntityId } from '../../../../foundation/kernel/domain/unique-entity-id';

// -----------------------------------------------------------------------------
// Exceptions
// -----------------------------------------------------------------------------

import { LegalConsentInvariantException } from '../exceptions/legal-consent-invariant.exception';

// -----------------------------------------------------------------------------
// Value Objects
// -----------------------------------------------------------------------------

import { LegalConsentPublicId } from '../value-objects/legal-consent-public-id.vo';

import { LegalConsentIdentityId } from '../value-objects/legal-consent-identity-id.vo';

import { LegalConsentTermsVersion } from '../value-objects/legal-consent-terms-version.vo';

import { LegalConsentPrivacyPolicyVersion } from '../value-objects/legal-consent-privacy-policy-version.vo';

import { LegalConsentAcceptedAt } from '../value-objects/legal-consent-accepted-at.vo';
import { PublicEntityId } from '@foundation/kernel/domain/public-entity-id';

// =============================================================================
// Props
// =============================================================================

export interface LegalConsentAcceptanceProps {
  /**
   * Internal Identity database identifier.
   *
   * Corresponds to LegalConsentAcceptance.identityId.
   */
  identityId: LegalConsentIdentityId;

  /**
   * Version of the Terms and Conditions accepted.
   */
  termsVersion: LegalConsentTermsVersion;

  /**
   * Version of the Privacy Policy accepted.
   */
  privacyPolicyVersion: LegalConsentPrivacyPolicyVersion;

  /**
   * Authoritative timestamp when both documents were accepted.
   */
  acceptedAt: LegalConsentAcceptedAt;

  /**
   * IP address associated with the acceptance request.
   */
  ipAddress: string | undefined;

  /**
   * User agent associated with the acceptance request.
   */
  userAgent: string | undefined;

  /**
   * Record creation timestamp.
   */
  createdAt: Date;
}

// =============================================================================
// Entity
// =============================================================================

export class LegalConsentAcceptanceEntity extends Entity<
  LegalConsentAcceptanceProps,
  LegalConsentPublicId
> {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    props: LegalConsentAcceptanceProps,
    id?: UniqueEntityId,
    publicId?: LegalConsentPublicId,
  ) {
    super(props, id, publicId);
  }

  // ===========================================================================
  // Factory
  // ===========================================================================

  /**
   * Creates a new Legal Consent Acceptance entity.
   *
   * A single acceptance represents agreement to both:
   *
   * - the Terms and Conditions;
   * - the Privacy Policy.
   *
   * The public ID is generated when one is not supplied.
   *
   * This factory does not persist the acceptance.
   */
  public static create(
    props: LegalConsentAcceptanceProps,
    publicId?: LegalConsentPublicId,
  ): LegalConsentAcceptanceEntity {
    LegalConsentAcceptanceEntity.validateProps(props);

    const resolvedPublicId =
      publicId ?? new LegalConsentPublicId(new PublicEntityId().value);

    LegalConsentAcceptanceEntity.ensurePublicId(resolvedPublicId);

    return new LegalConsentAcceptanceEntity(
      props,
      new UniqueEntityId(),
      resolvedPublicId,
    );
  }

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  /**
   * Rehydrates an existing Legal Consent Acceptance entity.
   *
   * Rehydration preserves the identities supplied by persistence.
   *
   * It does not create, update or delete legal consent records.
   */
  public static rehydrate(
    props: LegalConsentAcceptanceProps,
    id: UniqueEntityId,
    publicId: LegalConsentPublicId,
  ): LegalConsentAcceptanceEntity {
    if (!(id instanceof UniqueEntityId)) {
      throw new LegalConsentInvariantException(
        'Legal Consent internal identity is required for rehydration.',
      );
    }

    LegalConsentAcceptanceEntity.ensurePublicId(publicId);

    LegalConsentAcceptanceEntity.validateProps(props);

    return new LegalConsentAcceptanceEntity(props, id, publicId);
  }

  // ===========================================================================
  // Identity
  // ===========================================================================

  public override get publicId(): LegalConsentPublicId {
    return super.publicId;
  }

  public override get id(): UniqueEntityId {
    return super.id;
  }

  // ===========================================================================
  // Identity Association
  // ===========================================================================

  public get identityId(): LegalConsentIdentityId {
    return this.props.identityId;
  }

  // ===========================================================================
  // Accepted Documents
  // ===========================================================================

  public get termsVersion(): LegalConsentTermsVersion {
    return this.props.termsVersion;
  }

  public get privacyPolicyVersion(): LegalConsentPrivacyPolicyVersion {
    return this.props.privacyPolicyVersion;
  }

  // ===========================================================================
  // Acceptance Timestamp
  // ===========================================================================

  public get acceptedAt(): LegalConsentAcceptedAt {
    return this.props.acceptedAt;
  }

  // ===========================================================================
  // Request Metadata
  // ===========================================================================

  public get ipAddress(): string | undefined {
    return this.props.ipAddress;
  }

  public hasIpAddress(): boolean {
    return this.props.ipAddress !== undefined;
  }

  public get userAgent(): string | undefined {
    return this.props.userAgent;
  }

  public hasUserAgent(): boolean {
    return this.props.userAgent !== undefined;
  }

  // ===========================================================================
  // Lifecycle
  // ===========================================================================

  public get createdAt(): Date {
    return new Date(this.props.createdAt.getTime());
  }

  // ===========================================================================
  // Invariants
  // ===========================================================================

  /**
   * Validates all Legal Consent Acceptance entity-level invariants.
   */
  private static validateProps(props: LegalConsentAcceptanceProps): void {
    if (props === undefined || props === null) {
      throw new LegalConsentInvariantException(
        'Legal Consent Acceptance properties are required.',
      );
    }

    // Identity

    if (!(props.identityId instanceof LegalConsentIdentityId)) {
      throw new LegalConsentInvariantException(
        'Legal Consent Identity ID is required and must be valid.',
      );
    }

    // Terms Version

    if (!(props.termsVersion instanceof LegalConsentTermsVersion)) {
      throw new LegalConsentInvariantException(
        'Legal Consent Terms version is required and must be valid.',
      );
    }

    // Privacy Policy Version

    if (
      !(props.privacyPolicyVersion instanceof LegalConsentPrivacyPolicyVersion)
    ) {
      throw new LegalConsentInvariantException(
        'Legal Consent Privacy Policy version is required and must be valid.',
      );
    }

    // Acceptance Timestamp

    if (!(props.acceptedAt instanceof LegalConsentAcceptedAt)) {
      throw new LegalConsentInvariantException(
        'Legal Consent acceptance timestamp is required and must be valid.',
      );
    }

    // IP Address

    if (
      props.ipAddress !== undefined &&
      (typeof props.ipAddress !== 'string' || !props.ipAddress.trim())
    ) {
      throw new LegalConsentInvariantException(
        'Legal Consent IP address must be a non-empty string when provided.',
      );
    }

    // User Agent

    if (
      props.userAgent !== undefined &&
      (typeof props.userAgent !== 'string' || !props.userAgent.trim())
    ) {
      throw new LegalConsentInvariantException(
        'Legal Consent user agent must be a non-empty string when provided.',
      );
    }

    // Created At

    if (
      !(props.createdAt instanceof Date) ||
      Number.isNaN(props.createdAt.getTime())
    ) {
      throw new LegalConsentInvariantException(
        'Legal Consent creation timestamp must be valid.',
      );
    }
  }

  // ===========================================================================
  // Public Identity Guard
  // ===========================================================================

  private static ensurePublicId(publicId: LegalConsentPublicId): void {
    if (!(publicId instanceof LegalConsentPublicId)) {
      throw new LegalConsentInvariantException(
        'Legal Consent public identity is required and must be valid.',
      );
    }
  }
}
