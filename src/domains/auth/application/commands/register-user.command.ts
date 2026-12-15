// -----------------------------------------------------------------------------
// sisiMove — Register User Command
// -----------------------------------------------------------------------------
//
// Application intent:
//
//   Register a new sisiMove user account.
//
// This command represents the business request to establish a new user
// account and its foundational marketplace and financial account state.
//
// Registration provisions:
//
//   Identity
//   ├── ACTIVE
//   │
//   ├── Authentication
//   │   └── ACTIVE
//   │
//   ├── Verification
//   │   └── PENDING / NONE
//   │
//   ├── TravellerProfile
//   │   └── TravellerProfilePreferences
//   │
//   ├── TrustProfile
//   │
//   └── FinancialAccount
//       └── FinancialAccountBalance
//
// The Financial Account is created through the Financial domain's
// application contract. Registration does not construct the Financial
// Account aggregate directly.
//
// Financial Account initialization is owned by the Financial domain:
//
//   - account type: USER
//   - lifecycle status: ACTIVE
//   - owner: newly created Identity public ID
//   - currency: KES
//   - available balance: 0
//   - pending balance: 0
//   - held balance: 0
//   - balance version: 1
//
// These values are application/domain policy and are not supplied by
// the registration caller.
//
// -----------------------------------------------------------------------------
// MEMBERSHIP AND VERIFICATION
// -----------------------------------------------------------------------------
//
// Registration does NOT establish MEMBER or DRIVER status.
//
// Initial verification state:
//
//   VerificationLevel.NONE
//        │
//        └── member verification
//               │
//               ▼
//             MEMBER
//               │
//               └── driver verification
//                      │
//                      ▼
//                    DRIVER
//
// TravellerProfile creation does not imply verified membership.
//
// Registration MUST NOT assign an Identity MEMBER or DRIVER role.
//
// Membership and driver status are established separately through
// their respective verification workflows.
//
// -----------------------------------------------------------------------------
// LEGAL CONSENT
// -----------------------------------------------------------------------------
//
// Registration requires explicit acceptance of BOTH:
//
//   - Terms and Conditions
//   - Privacy Policy
//
// Acceptance decisions are represented independently:
//
//   termsAccepted
//   privacyPolicyAccepted
//
// Both values MUST be true.
//
// The registration caller cannot supply:
//
//   - Terms document version
//   - Privacy Policy document version
//   - Acceptance timestamp
//
// Those values are controlled by the Legal Consent capability.
//
// The RegisterUserHandler must create the legal consent acceptance
// through CreateLegalConsentAcceptanceHandler after Identity creation.
//
// Legal consent persistence MUST participate in the same UnitOfWork
// transaction as the complete registration workflow.
//
// If consent persistence or any other registration operation fails,
// the entire registration transaction MUST roll back.
//
// Legal consent is identity-level, not role-level.
//
// -----------------------------------------------------------------------------
// REGISTRATION DOES NOT CREATE
// -----------------------------------------------------------------------------
//
//   - IdentityRole / MEMBER role assignment
//   - Session
//   - Device
//   - Recovery
//   - OTP challenge
//   - VerificationRequest
//   - Asset
//   - Journey
//   - Booking
//
// Registration also does NOT create financial activity records:
//
//   - FinancialTransaction
//   - FinancialTransactionEntry
//   - FinancialPayment
//   - FinancialPaymentMethod
//   - FinancialPaymentAttempt
//   - FinancialAccountHold
//   - FinancialAccountWithdrawal
//   - FinancialSettlement
//   - FinancialSettlementItem
//   - FinancialSettlementAllocation
//   - FinancialDisbursement
//   - FinancialDisbursementAttempt
//   - FinancialDisbursementDestination
//
// Registration does NOT create accounting records:
//
//   - AccountingAccount
//   - AccountingPeriod
//   - AccountingJournal
//   - AccountingJournalEntry
//   - AccountingJournalLine
//
// The Financial Account represents foundational account infrastructure.
// Financial transactions and accounting records are created only when
// actual financial activity occurs.
//
// Authentication/session establishment belongs to SignInCommand.
//
// -----------------------------------------------------------------------------
// ARCHITECTURAL NOTES
// -----------------------------------------------------------------------------
//
//   - confirmPassword is intentionally excluded. It belongs to
//     presentation/DTO validation.
//
//   - password is transient sensitive input. The handler passes it only
//     to the PasswordHasher security boundary. It must never be persisted,
//     published, logged, or included in events.
//
//   - termsAccepted and privacyPolicyAccepted are independent,
//     mandatory registration prerequisites.
//
//   - Legal document versions and acceptance timestamps are backend-owned.
//
//   - LegalConsentAcceptance is associated with the internal Identity ID
//     at persistence level. The registration handler must pass the correct
//     identity reference required by the Legal Consent application contract.
//
//   - VerificationLevel.MEMBER is established by verification,
//     not registration.
//
//   - The Financial Account type and currency are not caller-supplied.
//
//   - The newly created Identity public ID is passed to the Financial
//     domain as an opaque FinancialAccountOwnerPublicId.
//
//   - Role assignments, verification outcomes, public IDs, password hashes,
//     sessions, and persistence details are not supplied by this command.
//
// -----------------------------------------------------------------------------
// COMMAND
// -----------------------------------------------------------------------------

import { Command } from '../../../../foundation/kernel/application/command';

export class RegisterUserCommand extends Command {
  public constructor(
    /**
     * Name of the traveller registering the account.
     */
    public readonly travellerName: string,

    /**
     * ISO country code associated with the registered traveller.
     */
    public readonly countryCode: string,

    /**
     * Email address used for authentication and account communication.
     */
    public readonly email: string,

    /**
     * Phone number used for authentication and account communication.
     */
    public readonly phoneNumber: string,

    /**
     * Plain-text password supplied transiently for authentication setup.
     *
     * The password must only cross the appropriate authentication/security
     * boundary and must never be persisted directly by registration.
     */
    public readonly password: string,

    /**
     * Explicit acceptance of the Terms and Conditions.
     *
     * Must be exactly true before registration can proceed.
     */
    public readonly termsAccepted: boolean,

    /**
     * Explicit acceptance of the Privacy Policy.
     *
     * Must be exactly true before registration can proceed.
     */
    public readonly privacyPolicyAccepted: boolean,
  ) {
    super();
  }
}

export default RegisterUserCommand;
