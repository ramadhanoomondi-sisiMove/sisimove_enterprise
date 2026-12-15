// -----------------------------------------------------------------------------
// SisiMove — Authentication — Register User Handler
// -----------------------------------------------------------------------------
//
// Application-level orchestration for complete user registration.
//
// Registration provisions:
//
//   Identity                  ACTIVE
//   LegalConsentAcceptance    ACCEPTED
//   FinancialAccount          USER / ACTIVE / KES
//   Verification              PENDING / NONE
//   TravellerProfile          ACTIVE / PUBLIC
//   TravellerProfilePreferences
//   TrustProfile              ACTIVE / NONE
//   Authentication            ACTIVE
//
// Registration does NOT:
//
//   - assign MEMBER or DRIVER roles;
//   - establish verified membership;
//   - create a Session or Device;
//   - authenticate the user;
//   - create financial activity;
//   - create accounting records.
//
// LEGAL CONSENT
//
// Both Terms and Conditions and Privacy Policy must be accepted.
//
// Their active versions are obtained from the backend-owned
// CURRENT_LEGAL_CONSENT_DOCUMENT_VERSIONS policy.
//
// The internal Identity ID is used for the Legal Consent persistence
// relationship. Cross-domain references continue using Identity public ID.
//
// Legal consent persistence participates in the same UnitOfWork transaction
// as the complete registration workflow.
//
// TRANSACTION
//
// RegisterUserHandler
//       |
//       v
// UnitOfWork.execute()
//       |
//       ├── Create Identity
//       ├── Create Legal Consent Acceptance
//       ├── Create Financial Account
//       ├── Create Verification
//       ├── Create TravellerProfile
//       ├── Create Preferences
//       ├── Create TrustProfile
//       ├── Create Authentication
//       └── Activate Authentication
//       |
//       v
//     COMMIT
//
// If any operation fails, the complete transaction is rolled back.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Node.js
// -----------------------------------------------------------------------------

import { randomUUID } from 'node:crypto';

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Foundation — Application
// -----------------------------------------------------------------------------

import type { CommandHandler } from '../../../../foundation/kernel/application/command-handler';

// -----------------------------------------------------------------------------
// Foundation — Persistence
// -----------------------------------------------------------------------------

import { UNIT_OF_WORK } from '../../../../foundation/persistence/unit-of-work.token';
import type { UnitOfWork } from '../../../../foundation/persistence/unit-of-work.interface';

// -----------------------------------------------------------------------------
// Foundation — Security
// -----------------------------------------------------------------------------

import type { PasswordHasher } from '../../../../foundation/security/password-hasher.interface';

// -----------------------------------------------------------------------------
// Authentication — Application Tokens
// -----------------------------------------------------------------------------

import { AUTH_TOKENS } from '../auth.tokens';

// -----------------------------------------------------------------------------
// Authentication — Command
// -----------------------------------------------------------------------------

import type { RegisterUserCommand } from '../commands/register-user.command';

// -----------------------------------------------------------------------------
// Authentication — Authentication Commands
// -----------------------------------------------------------------------------

import {
  ActivateAuthenticationCommand,
  CreateAuthenticationCommand,
} from '../../application/commands';

// -----------------------------------------------------------------------------
// Authentication — Authentication Handlers
// -----------------------------------------------------------------------------

import {
  ActivateAuthenticationHandler,
  CreateAuthenticationHandler,
} from '../../application/command-handlers';

// -----------------------------------------------------------------------------
// Authentication — Authentication Aggregate
// -----------------------------------------------------------------------------

import { AuthenticationAggregate } from '../../domain/aggregates/authentication.aggregate';

// -----------------------------------------------------------------------------
// Authentication — Authentication Value Objects
// -----------------------------------------------------------------------------

import {
  AuthenticationIdentityPublicId,
  AuthenticationPasswordHash,
} from '../../domain/value-objects';

// -----------------------------------------------------------------------------
// Identity — Application Tokens
// -----------------------------------------------------------------------------

import { IDENTITY_TOKENS } from '../../../identity/application/identity.tokens';

// -----------------------------------------------------------------------------
// Identity — Commands
// -----------------------------------------------------------------------------

import {
  CreateIdentityCommand,
  CreateVerificationCommand,
} from '../../../identity/application/commands';

// -----------------------------------------------------------------------------
// Identity — Handlers
// -----------------------------------------------------------------------------

import {
  CreateIdentityHandler,
  CreateVerificationHandler,
} from '../../../identity/application/command-handlers';

// -----------------------------------------------------------------------------
// Identity — Value Objects
// -----------------------------------------------------------------------------

import {
  IdentityEmail,
  IdentityPhoneNumber,
} from '../../../identity/domain/value-objects';

// -----------------------------------------------------------------------------
// Identity — Aggregates
// -----------------------------------------------------------------------------

import {
  IdentityAggregate,
  VerificationAggregate,
} from '../../../identity/domain/aggregates';

// -----------------------------------------------------------------------------
// Identity — Exceptions
// -----------------------------------------------------------------------------

import { IdentityInvariantException } from '../../../identity/domain/exceptions';

// -----------------------------------------------------------------------------
// Traveller Profile — Application Tokens
// -----------------------------------------------------------------------------

import { TRAVELLER_PROFILE_TOKENS } from '../../../social/application/traveller-profile.tokens';

// -----------------------------------------------------------------------------
// Traveller Profile — Commands
// -----------------------------------------------------------------------------

import {
  CreateTravellerProfileCommand,
  CreateTravellerProfilePreferencesCommand,
} from '../../../social/application/commands';

// -----------------------------------------------------------------------------
// Traveller Profile — Handlers
// -----------------------------------------------------------------------------

import {
  CreateTravellerProfileHandler,
  CreateTravellerProfilePreferencesHandler,
} from '../../../social/application/handlers';

// -----------------------------------------------------------------------------
// Traveller Profile — Aggregate
// -----------------------------------------------------------------------------

import { TravellerProfileAggregate } from '../../../social/domain/aggregates/traveller-profile.aggregate';

// -----------------------------------------------------------------------------
// Trust — Application Tokens
// -----------------------------------------------------------------------------

import { TRUST_PROFILE_TOKENS } from '../../../trust/application/trust-profile.tokens';

// -----------------------------------------------------------------------------
// Trust — Commands
// -----------------------------------------------------------------------------

import { CreateTrustProfileCommand } from '../../../trust/application/commands/trust-profile/create-trust-profile.command';

// -----------------------------------------------------------------------------
// Trust — Handlers
// -----------------------------------------------------------------------------

import { CreateTrustProfileHandler } from '../../../trust/application/handlers/trust-profile/create-trust-profile.handler';

// -----------------------------------------------------------------------------
// Trust — Aggregate
// -----------------------------------------------------------------------------

import { TrustProfileAggregate } from '../../../trust/domain/aggregates/trust-profile.aggregate';

// -----------------------------------------------------------------------------
// Financial Account — Application Tokens
// -----------------------------------------------------------------------------

import { FINANCIAL_ACCOUNT_TOKENS } from '../../../financial/application/financial-account.tokens';

// -----------------------------------------------------------------------------
// Financial Account — Command
// -----------------------------------------------------------------------------

import { CreateFinancialAccountCommand } from '../../../financial/application/commands/create-financial-account.command';

// -----------------------------------------------------------------------------
// Financial Account — Handler
// -----------------------------------------------------------------------------

import { CreateFinancialAccountHandler } from '../../../financial/application/command-handlers/create-financial-account.handler';

// -----------------------------------------------------------------------------
// Financial Account — Aggregate
// -----------------------------------------------------------------------------

import { FinancialAccountAggregate } from '../../../financial/domain/aggregates/financial-account.aggregate';

// -----------------------------------------------------------------------------
// Financial Account — Value Objects
// -----------------------------------------------------------------------------

import {
  Currency,
  FinancialAccountOwnerPublicId,
  FinancialAccountType,
} from '../../../financial/domain/value-objects';

// -----------------------------------------------------------------------------
// Legal Consent — Application Tokens
// -----------------------------------------------------------------------------

import { LEGAL_CONSENT_TOKENS } from '../../../legal-consent/application/legal-consent.tokens';

// -----------------------------------------------------------------------------
// Legal Consent — Application Command
// -----------------------------------------------------------------------------

import { CreateLegalConsentAcceptanceCommand } from '../../../legal-consent/application/commands/create-legal-consent-acceptance.command';

// -----------------------------------------------------------------------------
// Legal Consent — Application Handler
// -----------------------------------------------------------------------------

import { CreateLegalConsentAcceptanceHandler } from '../../../legal-consent/application/command-handlers/create-legal-consent-acceptance.handler';

// -----------------------------------------------------------------------------
// Legal Consent — Backend Document Version Policy
// -----------------------------------------------------------------------------

import { CURRENT_LEGAL_CONSENT_DOCUMENT_VERSIONS } from '../../../legal-consent/application/policies/current-legal-consent-document-versions.policy';

// -----------------------------------------------------------------------------
// Legal Consent — Domain Entity
// -----------------------------------------------------------------------------

import { LegalConsentAcceptanceEntity } from '../../../legal-consent/domain/entities/legal-consent-acceptance.entity';

// -----------------------------------------------------------------------------
// Legal Consent — Domain Value Objects
// -----------------------------------------------------------------------------

import { LegalConsentIdentityId } from '../../../legal-consent/domain/value-objects/legal-consent-identity-id.vo';

// =============================================================================
// Registration Result
// =============================================================================

/**
 * Authoritative result returned after successful user registration.
 *
 * Registration establishes:
 *
 * - Identity;
 * - Legal Consent Acceptance;
 * - Verification;
 * - TravellerProfile;
 * - TrustProfile;
 * - Authentication;
 * - Financial Account.
 *
 * Session and token state are intentionally absent because registration
 * does not authenticate the user.
 */
export interface RegisterUserResult {
  readonly identity: IdentityAggregate;

  readonly legalConsentAcceptance: LegalConsentAcceptanceEntity;

  readonly verification: VerificationAggregate;

  readonly travellerProfile: TravellerProfileAggregate;

  readonly trustProfile: TrustProfileAggregate;

  readonly authentication: AuthenticationAggregate;

  readonly financialAccount: FinancialAccountAggregate;
}

// =============================================================================
// Handler
// =============================================================================

/**
 * Orchestrates complete user registration.
 *
 * The handler coordinates application handlers across bounded contexts.
 *
 * It does not access Prisma or construct persistence records directly.
 *
 * The entire registration workflow executes inside one UnitOfWork boundary.
 */
@Injectable()
export class RegisterUserHandler implements CommandHandler<
  RegisterUserCommand,
  RegisterUserResult
> {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    // -------------------------------------------------------------------------
    // Unit of Work
    // -------------------------------------------------------------------------

    @Inject(UNIT_OF_WORK)
    private readonly unitOfWork: UnitOfWork,

    // -------------------------------------------------------------------------
    // Identity
    // -------------------------------------------------------------------------

    @Inject(IDENTITY_TOKENS.COMMAND_HANDLERS.CREATE_IDENTITY)
    private readonly createIdentityHandler: CreateIdentityHandler,

    // -------------------------------------------------------------------------
    // Legal Consent
    // -------------------------------------------------------------------------

    @Inject(
      LEGAL_CONSENT_TOKENS.COMMAND_HANDLERS.CREATE_LEGAL_CONSENT_ACCEPTANCE,
    )
    private readonly createLegalConsentAcceptanceHandler: CreateLegalConsentAcceptanceHandler,

    // -------------------------------------------------------------------------
    // Verification
    // -------------------------------------------------------------------------

    @Inject(IDENTITY_TOKENS.COMMAND_HANDLERS.CREATE_VERIFICATION)
    private readonly createVerificationHandler: CreateVerificationHandler,

    // -------------------------------------------------------------------------
    // Traveller Profile
    // -------------------------------------------------------------------------

    @Inject(TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.CREATE)
    private readonly createTravellerProfileHandler: CreateTravellerProfileHandler,

    // -------------------------------------------------------------------------
    // Traveller Profile Preferences
    // -------------------------------------------------------------------------

    @Inject(TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.CREATE_PREFERENCES)
    private readonly createTravellerProfilePreferencesHandler: CreateTravellerProfilePreferencesHandler,

    // -------------------------------------------------------------------------
    // Trust Profile
    // -------------------------------------------------------------------------

    @Inject(TRUST_PROFILE_TOKENS.COMMAND_HANDLERS.CREATE)
    private readonly createTrustProfileHandler: CreateTrustProfileHandler,

    // -------------------------------------------------------------------------
    // Authentication
    // -------------------------------------------------------------------------

    @Inject(AUTH_TOKENS.COMMAND_HANDLERS.CREATE_AUTHENTICATION)
    private readonly createAuthenticationHandler: CreateAuthenticationHandler,

    @Inject(AUTH_TOKENS.COMMAND_HANDLERS.ACTIVATE_AUTHENTICATION)
    private readonly activateAuthenticationHandler: ActivateAuthenticationHandler,

    // -------------------------------------------------------------------------
    // Financial Account
    // -------------------------------------------------------------------------

    @Inject(FINANCIAL_ACCOUNT_TOKENS.COMMAND_HANDLERS.CREATE)
    private readonly createFinancialAccountHandler: CreateFinancialAccountHandler,

    // -------------------------------------------------------------------------
    // Password Hasher
    // -------------------------------------------------------------------------

    @Inject(AUTH_TOKENS.APPLICATION_SERVICES.PASSWORD_HASHER)
    private readonly passwordHasher: PasswordHasher,
  ) {}

  // ===========================================================================
  // Execute
  // ===========================================================================

  /**
   * Executes complete user registration atomically.
   *
   * Every database-backed registration operation participates in the
   * calling UnitOfWork transaction.
   *
   * If any operation fails, the UnitOfWork implementation rolls back
   * the transaction.
   */
  public async execute(
    command: RegisterUserCommand,
  ): Promise<RegisterUserResult> {
    // -------------------------------------------------------------------------
    // 1. Validate Registration Command
    // -------------------------------------------------------------------------

    if (command === undefined || command === null) {
      throw new IdentityInvariantException(
        'Register user command is required.',
      );
    }

    // -------------------------------------------------------------------------
    // 1.1 Validate Legal Consent Decisions
    // -------------------------------------------------------------------------

    if (
      command.termsAccepted !== true ||
      command.privacyPolicyAccepted !== true
    ) {
      throw new IdentityInvariantException(
        'Terms and Privacy Policy must both be accepted before registration.',
      );
    }

    // -------------------------------------------------------------------------
    // 2. Construct Identity Value Objects
    // -------------------------------------------------------------------------

    const email = IdentityEmail.create(command.email);

    const phoneNumber = IdentityPhoneNumber.create(command.phoneNumber);

    // -------------------------------------------------------------------------
    // 3. Execute Complete Registration Inside One UnitOfWork
    // -------------------------------------------------------------------------

    return this.unitOfWork.execute(async () => {
      // =======================================================================
      // 3.1 Create Identity
      // =======================================================================

      const identityCorrelationId = randomUUID();

      const createIdentityCommand = new CreateIdentityCommand(
        email,
        phoneNumber,
        identityCorrelationId,
      );

      const identity = await this.createIdentityHandler.execute(
        createIdentityCommand,
      );

      // =======================================================================
      // 3.2 Create Legal Consent Acceptance
      // =======================================================================
      //
      // Identity creation has completed.
      //
      // LegalConsentAcceptance.identityId references the internal
      // Identity.id database identifier.
      //
      // This is deliberately different from identity.publicId, which
      // is used for opaque cross-domain references.
      //
      // Document versions are obtained exclusively from backend policy.
      //
      // The registration caller cannot override these versions.
      //
      // The acceptance timestamp is generated by the Legal Consent
      // application handler.
      //
      // =======================================================================

      const legalConsentIdentityId = LegalConsentIdentityId.create(
        identity.id.value,
      );

      const createLegalConsentAcceptanceCommand =
        new CreateLegalConsentAcceptanceCommand(
          legalConsentIdentityId,
          CURRENT_LEGAL_CONSENT_DOCUMENT_VERSIONS.termsVersion,
          CURRENT_LEGAL_CONSENT_DOCUMENT_VERSIONS.privacyPolicyVersion,
        );

      const legalConsentAcceptance =
        await this.createLegalConsentAcceptanceHandler.execute(
          createLegalConsentAcceptanceCommand,
        );

      // =======================================================================
      // 3.3 Create Financial Account
      // =======================================================================
      //
      // The Identity public ID is passed as an opaque owner reference.
      //
      // Registration creates one USER financial account denominated in KES.
      //
      // The Financial Account aggregate owns:
      //
      //   - account public ID;
      //   - ACTIVE lifecycle state;
      //   - initial zero balance;
      //   - balance version.
      //
      // =======================================================================

      const financialAccountCorrelationId = randomUUID();

      const financialAccountOwnerPublicId =
        FinancialAccountOwnerPublicId.create(identity.publicId.value);

      const financialAccountType = FinancialAccountType.create('USER');

      const financialAccountCurrency = Currency.create('KES');

      const createFinancialAccountCommand = new CreateFinancialAccountCommand(
        financialAccountOwnerPublicId,
        financialAccountType,
        financialAccountCurrency,
        financialAccountCorrelationId,
      );

      const financialAccount = await this.createFinancialAccountHandler.execute(
        createFinancialAccountCommand,
      );

      // =======================================================================
      // 3.4 Create Verification
      // =======================================================================
      //
      // Initial state:
      //
      //   status = PENDING
      //   level  = NONE
      //
      // No VerificationRequest is created here.
      //
      // Registration does not assign MEMBER or DRIVER roles.
      //
      // =======================================================================

      const verificationCorrelationId = randomUUID();

      const createVerificationCommand = new CreateVerificationCommand(
        identity.publicId,
        verificationCorrelationId,
      );

      const verification = await this.createVerificationHandler.execute(
        createVerificationCommand,
      );

      // =======================================================================
      // 3.5 Derive Initial TravellerProfile Handle
      // =======================================================================

      const handle = command.travellerName
        .trim()
        .toLowerCase()
        .replace(/\s+/g, '_');

      // =======================================================================
      // 3.6 Create TravellerProfile
      // =======================================================================

      const travellerProfileCorrelationId = randomUUID();

      const createTravellerProfileCommand = new CreateTravellerProfileCommand(
        identity.publicId.value,
        handle,
        null,
        null,
        command.countryCode,
        undefined,
        undefined,
        travellerProfileCorrelationId,
      );

      const travellerProfile = await this.createTravellerProfileHandler.execute(
        createTravellerProfileCommand,
      );

      // =======================================================================
      // 3.7 Create TravellerProfile Preferences
      // =======================================================================
      //
      // Default registration preferences:
      //
      //   showJourneyHistory    = true
      //   showJourneyStatistics = true
      //   allowJourneyInvites   = true
      //
      // =======================================================================

      const preferencesCorrelationId = randomUUID();

      const createPreferencesCommand =
        new CreateTravellerProfilePreferencesCommand(
          travellerProfile.aggregateId.toString(),
          true,
          true,
          true,
          preferencesCorrelationId,
        );

      await this.createTravellerProfilePreferencesHandler.execute(
        createPreferencesCommand,
      );

      // =======================================================================
      // 3.8 Create TrustProfile
      // =======================================================================
      //
      // Initial state:
      //
      //   status            = ACTIVE
      //   verificationLevel = NONE
      //
      // Trust statistics are initialized by CreateTrustProfileHandler.
      //
      // =======================================================================

      const trustProfileCorrelationId = randomUUID();

      const createTrustProfileCommand = new CreateTrustProfileCommand(
        identity.publicId.value,
        undefined,
        undefined,
        trustProfileCorrelationId,
      );

      const trustProfile = await this.createTrustProfileHandler.execute(
        createTrustProfileCommand,
      );

      // =======================================================================
      // 3.9 Hash Registration Password
      // =======================================================================
      //
      // Plaintext password exists only as transient input.
      //
      // It must never be persisted, logged, published, or returned.
      //
      // =======================================================================

      const passwordHashValue = await this.passwordHasher.hash(
        command.password,
      );

      // =======================================================================
      // 3.10 Convert Password Hash Into Authentication Value Object
      // =======================================================================

      const passwordHash = AuthenticationPasswordHash.create(passwordHashValue);

      // =======================================================================
      // 3.11 Construct Authentication Identity Reference
      // =======================================================================

      const authenticationIdentityPublicId = new AuthenticationIdentityPublicId(
        identity.publicId.value,
      );

      // =======================================================================
      // 3.12 Create Authentication
      // =======================================================================

      const authenticationCorrelationId = randomUUID();

      const createAuthenticationCommand = new CreateAuthenticationCommand(
        authenticationIdentityPublicId,
        authenticationCorrelationId,
        passwordHash,
      );

      const pendingAuthentication =
        await this.createAuthenticationHandler.execute(
          createAuthenticationCommand,
        );

      // =======================================================================
      // 3.13 Activate Authentication
      // =======================================================================

      const activateAuthenticationCommand = new ActivateAuthenticationCommand(
        pendingAuthentication.publicId,
        authenticationCorrelationId,
      );

      const authentication = await this.activateAuthenticationHandler.execute(
        activateAuthenticationCommand,
      );

      // =======================================================================
      // 3.14 Return Complete Registration Result
      // =======================================================================
      //
      // Returning from this callback allows the UnitOfWork implementation
      // to commit the transaction.
      //
      // No Session or authentication token is returned.
      //
      // =======================================================================

      return {
        identity,
        legalConsentAcceptance,
        verification,
        travellerProfile,
        trustProfile,
        authentication,
        financialAccount,
      };
    });
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default RegisterUserHandler;
