// -----------------------------------------------------------------------------
// Journey Booking — Confirm With Payment Command Handler
// -----------------------------------------------------------------------------
//
// sisiMove — Confirm Journey Booking With Payment
//
// Responsibilities:
// - load and validate the Journey Booking;
// - load the associated Journey;
// - resolve the active BOOKING commission rule;
// - validate the passenger's commission-inclusive payment amount;
// - hold the full passenger payment amount;
// - increase the provider's pending balance by the journey fare only;
// - authorize and confirm the booking;
// - reserve journey capacity;
// - register the passenger as EXPECTED for boarding;
// - assess and persist the Commercial Booking Commission.
//
// Monetary representation:
// - Financial amounts are received in minor currency units.
// - This handler passes monetary amounts to Financial unchanged.
// - No monetary conversion is performed here.
//
// Financial model:
// - booking.pricing.totalAmount = provider journey fare;
// - booking.payment.amount = passenger payable amount;
// - passenger hold = fare + booking commission;
// - provider pending = fare only;
// - Commercial Booking Commission = separately assessed.
//
// Commission assessment is not settlement or payout.
//
// Transaction ownership:
// Booking confirmation, financial authorization, boarding registration,
// and Commercial Booking Commission assessment participate in the same
// PrismaUnitOfWork transaction.
//
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

import type { CommandHandler } from '../../../../foundation/kernel/application/command-handler';
import { PrismaUnitOfWork } from '../../../../infrastructure/persistence/prisma-unit-of-work';

import type { ConfirmJourneyBookingWithPaymentCommand } from '../commands/confirm-journey-booking-with-payment.command';
import type { JourneyBookingAggregate } from '../../domain/aggregates/journey-booking.aggregate';
import { JourneyBookingNotFoundException } from '../../domain/exceptions';
import type { JourneyBookingRepository } from '../../domain/repositories/journey-booking.repository';
import { JOURNEY_BOOKING_TOKENS } from '../journey-booking.tokens';

import type { JourneyRepository } from '../../../journey/domain/repositories/journey.repository';
import { JOURNEY_TOKENS } from '../../../journey/application/journey.tokens';

import type { JourneyBoardingRepository } from '../../../journey-boarding/domain/repositories/journey-boarding.repository';
import { JOURNEY_BOARDING_TOKENS } from '../../../journey-boarding/application/journey-boarding.tokens';
import { JourneyBoardingParticipantEntity } from '../../../journey-boarding/domain/entities/journey-boarding-participant.entity';
import { JourneyBoardingJourneyId } from '../../../journey-boarding/domain/value-objects/journey-boarding-journey-id.vo';
import { JourneyBoardingMemberPublicId } from '../../../journey-boarding/domain/value-objects/journey-boarding-member-public-id.vo';
import { JourneyBoardingBookingPublicId } from '../../../journey-boarding/domain/value-objects/journey-boarding-booking-public-id.vo';
import { JourneyBoardingParticipantRole } from '../../../journey-boarding/domain/value-objects/journey-boarding-participant-role.vo';
import { JourneyBoardingParticipantStatus } from '../../../journey-boarding/domain/value-objects/journey-boarding-participant-status.vo';

// -----------------------------------------------------------------------------
// Commercial
// -----------------------------------------------------------------------------

import { COMMERCIAL_COMMISSION_RULE_TOKENS } from '../../../commercial/application/commercial-commission-rule.tokens';
import { GetActiveCommercialCommissionRuleQuery } from '../../../commercial/application/queries';
import type { GetActiveCommercialCommissionRuleHandler } from '../../../commercial/application/query-handlers';
import { CommercialCommissionType } from '../../../commercial/domain/value-objects/commercial-commission-type.vo';

import { COMMERCIAL_BOOKING_COMMISSION_TOKENS } from '../../../commercial/application/commercial-booking-commission.tokens';
import type { CommercialBookingCommissionRepository } from '../../../commercial/domain/repositories/commercial-booking-commission.repository';
import { CommercialBookingCommissionAggregate } from '../../../commercial/domain/aggregates/commercial-booking-commission.aggregate';
import { CommercialBookingCommissionEntity } from '../../../commercial/domain/entities/commercial-booking-commission.entity';

import { CommercialBookingCommissionBookingPublicId } from '../../../commercial/domain/value-objects/commercial-booking-commission-booking-public-id.vo';
import { CommercialBookingCommissionJourneyPublicId } from '../../../commercial/domain/value-objects/commercial-booking-commission-journey-public-id.vo';
import { CommercialBookingCommissionPercentage } from '../../../commercial/domain/value-objects/commercial-booking-commission-percentage.vo';
import { CommercialBookingCommissionBaseAmount } from '../../../commercial/domain/value-objects/commercial-booking-commission-base-amount.vo';
import { CommercialBookingCommissionAmount } from '../../../commercial/domain/value-objects/commercial-booking-commission-amount.vo';
import { CommercialBookingCommissionCurrency } from '../../../commercial/domain/value-objects/commercial-booking-commission-currency.vo';

// -----------------------------------------------------------------------------
// Financial
// -----------------------------------------------------------------------------

import type { FinancialAccountRepository } from '../../../financial/domain/repositories/financial-account.repository';
import { FINANCIAL_ACCOUNT_TOKENS } from '../../../financial/application/financial-account.tokens';
import { FinancialAccountOwnerPublicId } from '../../../financial/domain/value-objects/financial-account-owner-public-id.vo';
import { FinancialAccountNotFoundException } from '../../../financial/domain/exceptions';

import type { FinancialAccountHoldRepository } from '../../../financial/domain/repositories/financial-account-hold.repository';
import { FINANCIAL_ACCOUNT_HOLD_TOKENS } from '../../../financial/application/financial-account-hold.tokens';
import { FinancialAccountHoldAggregate } from '../../../financial/domain/aggregates/financial-account-hold.aggregate';
import { FinancialAccountHoldEntity } from '../../../financial/domain/entities/financial-account-hold.entity';
import { FinancialAccountHeldAmount } from '../../../financial/domain/value-objects/financial-account-held-amount.vo';
import { FinancialHoldReference } from '../../../financial/domain/value-objects/financial-hold-reference.vo';

import type { FinancialTransactionRepository } from '../../../financial/domain/repositories/financial-transaction.repository';
import { FINANCIAL_TRANSACTION_TOKENS } from '../../../financial/application/financial-transaction.tokens';
import { FinancialTransactionAggregate } from '../../../financial/domain/aggregates/financial-transaction.aggregate';

import {
  Currency,
  FinancialAccountReference,
  FinancialBalanceType,
  FinancialTransactionEntryType,
  FinancialTransactionReference,
  FinancialTransactionType,
  Money,
} from '../../../financial/domain/value-objects';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class ConfirmJourneyBookingWithPaymentHandler implements CommandHandler<
  ConfirmJourneyBookingWithPaymentCommand,
  JourneyBookingAggregate
> {
  public constructor(
    @Inject(JOURNEY_BOOKING_TOKENS.REPOSITORY)
    private readonly repository: JourneyBookingRepository,

    @Inject(JOURNEY_TOKENS.REPOSITORY)
    private readonly journeyRepository: JourneyRepository,

    @Inject(JOURNEY_BOARDING_TOKENS.REPOSITORY)
    private readonly journeyBoardingRepository: JourneyBoardingRepository,

    @Inject(COMMERCIAL_COMMISSION_RULE_TOKENS.QUERY_HANDLERS.GET_ACTIVE)
    private readonly getActiveCommissionRuleHandler: GetActiveCommercialCommissionRuleHandler,

    @Inject(COMMERCIAL_BOOKING_COMMISSION_TOKENS.REPOSITORY)
    private readonly commercialBookingCommissionRepository: CommercialBookingCommissionRepository,

    @Inject(FINANCIAL_ACCOUNT_TOKENS.REPOSITORY)
    private readonly financialAccountRepository: FinancialAccountRepository,

    @Inject(FINANCIAL_ACCOUNT_HOLD_TOKENS.REPOSITORY)
    private readonly financialAccountHoldRepository: FinancialAccountHoldRepository,

    @Inject(FINANCIAL_TRANSACTION_TOKENS.REPOSITORY)
    private readonly financialTransactionRepository: FinancialTransactionRepository,

    private readonly unitOfWork: PrismaUnitOfWork,
  ) {}

  // ===========================================================================
  // Execute
  // ===========================================================================

  public async execute(
    command: ConfirmJourneyBookingWithPaymentCommand,
  ): Promise<JourneyBookingAggregate> {
    return this.unitOfWork.execute(async () => {
      // -----------------------------------------------------------------------
      // 0. Resolve Operation Timestamps
      // -----------------------------------------------------------------------

      const authorizedAt = command.authorizedAt ?? new Date();
      const confirmedAt = command.confirmedAt ?? authorizedAt;

      // -----------------------------------------------------------------------
      // 1. Load Booking
      // -----------------------------------------------------------------------

      const booking = await this.repository.findByPublicId(
        command.journeyBookingPublicId,
      );

      if (booking === null) {
        throw new JourneyBookingNotFoundException(
          command.journeyBookingPublicId.value,
        );
      }

      // -----------------------------------------------------------------------
      // 2. Load Journey
      // -----------------------------------------------------------------------

      const journey = await this.journeyRepository.findByPublicId(
        booking.journeyPublicId,
      );

      if (journey === null) {
        throw new Error(
          `Journey was not found for public ID "${booking.journeyPublicId.value}".`,
        );
      }

      // -----------------------------------------------------------------------
      // 3. Validate Booking Pricing Snapshot
      // -----------------------------------------------------------------------

      const pricing = booking.pricing;

      if (pricing === undefined) {
        throw new Error(
          `Journey Booking "${booking.publicId.value}" does not contain a pricing snapshot.`,
        );
      }

      const providerFare = pricing.totalAmount.value;
      const pricingCurrency = pricing.currency.value;

      // -----------------------------------------------------------------------
      // 4. Resolve Active Booking Commission Rule
      // -----------------------------------------------------------------------

      const bookingCommissionType = CommercialCommissionType.create('BOOKING');

      const bookingCommissionRule =
        await this.getActiveCommissionRuleHandler.execute(
          new GetActiveCommercialCommissionRuleQuery(
            bookingCommissionType,
            confirmedAt,
          ),
        );

      if (!bookingCommissionRule.canAssess(confirmedAt)) {
        throw new Error(
          'An effective BOOKING commission rule is required to confirm this Journey Booking.',
        );
      }

      // -----------------------------------------------------------------------
      // 5. Validate Commission-Inclusive Payment
      // -----------------------------------------------------------------------

      const commissionPercentage = bookingCommissionRule.percentage.value;

      const commissionAmount = Math.round(
        (providerFare * commissionPercentage) / 100,
      );

      const expectedPassengerPayment = providerFare + commissionAmount;

      const payment = booking.payment;

      if (payment === undefined) {
        throw new Error(
          `Journey Booking "${booking.publicId.value}" does not contain a payment.`,
        );
      }

      if (payment.amount.value !== expectedPassengerPayment) {
        throw new Error(
          `Passenger payment amount mismatch for booking "${booking.publicId.value}". Expected ${expectedPassengerPayment} (${providerFare} fare + ${commissionAmount} commission), received ${payment.amount.value}.`,
        );
      }

      if (payment.currency.value !== pricingCurrency) {
        throw new Error(
          `Booking payment currency does not match journey pricing currency for booking "${booking.publicId.value}".`,
        );
      }

      // -----------------------------------------------------------------------
      // 6. Protect Commercial Commission Uniqueness
      // -----------------------------------------------------------------------

      const commercialBookingPublicId =
        CommercialBookingCommissionBookingPublicId.create(
          booking.publicId.value,
        );

      const existingCommission =
        await this.commercialBookingCommissionRepository.findByBookingPublicId(
          commercialBookingPublicId,
        );

      if (existingCommission !== null) {
        throw new Error(
          `A Commercial Booking Commission already exists for booking "${booking.publicId.value}" with status "${existingCommission.status.value}".`,
        );
      }

      // -----------------------------------------------------------------------
      // 7. Hold Passenger Funds and Allocate Provider Fare
      // -----------------------------------------------------------------------

      await this.authorizeFinancialPayment(
        booking,
        journey,
        command,
        providerFare,
        authorizedAt,
      );

      // -----------------------------------------------------------------------
      // 8. Authorize Payment on Booking
      // -----------------------------------------------------------------------

      booking.authorizePayment(
        command.transactionPublicId,
        command.correlationId,
        command.causationId,
        authorizedAt,
      );

      // -----------------------------------------------------------------------
      // 9. Confirm Booking
      // -----------------------------------------------------------------------

      booking.confirm(command.correlationId, command.causationId, confirmedAt);

      // -----------------------------------------------------------------------
      // 10. Reserve Journey Capacity
      // -----------------------------------------------------------------------

      await this.journeyRepository.reserveCapacitySeats(
        journey.journeyId,
        booking.seats.value,
      );

      // -----------------------------------------------------------------------
      // 11. Register Passenger as EXPECTED for Boarding
      // -----------------------------------------------------------------------

      await this.registerExpectedPassengerForBoarding(
        booking,
        journey.id.toString(),
      );

      // -----------------------------------------------------------------------
      // 12. Persist Booking
      // -----------------------------------------------------------------------

      await this.repository.save(booking);

      // -----------------------------------------------------------------------
      // 13. Assess and Persist Commercial Booking Commission
      // -----------------------------------------------------------------------

      await this.assessBookingCommission(
        booking,
        bookingCommissionRule,
        providerFare,
        commissionAmount,
        pricingCurrency,
        confirmedAt,
        command.correlationId,
      );

      return booking;
    });
  }

  // ===========================================================================
  // Assess Booking Commission
  // ===========================================================================

  private async assessBookingCommission(
    booking: JourneyBookingAggregate,
    bookingCommissionRule: Awaited<
      ReturnType<GetActiveCommercialCommissionRuleHandler['execute']>
    >,
    providerFare: number,
    commissionAmount: number,
    currency: string,
    assessedAt: Date,
    correlationId: string,
  ): Promise<void> {
    // -------------------------------------------------------------------------
    // 1. Create Commercial Assessment Snapshot
    // -------------------------------------------------------------------------

    const commissionEntity = CommercialBookingCommissionEntity.create({
      commissionRulePublicId: bookingCommissionRule.publicId,

      bookingPublicId: CommercialBookingCommissionBookingPublicId.create(
        booking.publicId.value,
      ),

      journeyPublicId: new CommercialBookingCommissionJourneyPublicId(
        booking.journeyPublicId.value,
      ),

      percentage: CommercialBookingCommissionPercentage.create(
        bookingCommissionRule.percentage.value,
      ),

      baseAmount: CommercialBookingCommissionBaseAmount.create(providerFare),

      commissionAmount:
        CommercialBookingCommissionAmount.create(commissionAmount),

      currency: CommercialBookingCommissionCurrency.create(currency),

      createdAt: assessedAt,
      updatedAt: assessedAt,
    });

    // -------------------------------------------------------------------------
    // 2. Create Commercial Aggregate
    // -------------------------------------------------------------------------

    const commissionAggregate = CommercialBookingCommissionAggregate.create(
      commissionEntity,
      correlationId,
    );

    // -------------------------------------------------------------------------
    // 3. Assess Commission
    // -------------------------------------------------------------------------

    commissionAggregate.assess(assessedAt, correlationId);

    // -------------------------------------------------------------------------
    // 4. Persist Commercial Aggregate
    // -------------------------------------------------------------------------

    await this.commercialBookingCommissionRepository.save(commissionAggregate);
  }

  // ===========================================================================
  // Register Expected Passenger For Journey Boarding
  // ===========================================================================

  private async registerExpectedPassengerForBoarding(
    booking: JourneyBookingAggregate,
    journeyInternalId: string,
  ): Promise<void> {
    const journeyBoardingJourneyId =
      JourneyBoardingJourneyId.create(journeyInternalId);

    const boarding = await this.journeyBoardingRepository.findActiveByJourneyId(
      journeyBoardingJourneyId,
    );

    if (boarding === null) {
      throw new Error(
        `Active Journey Boarding was not found for Journey internal ID "${journeyInternalId}" while confirming booking "${booking.publicId.value}".`,
      );
    }

    const bookingPublicId = new JourneyBoardingBookingPublicId(
      booking.publicId.value,
    );

    const memberPublicId = new JourneyBoardingMemberPublicId(
      booking.passengerPublicId.value,
    );

    const existingByBooking =
      boarding.findParticipantByBooking(bookingPublicId);

    if (existingByBooking !== undefined) {
      const samePassenger =
        existingByBooking.memberPublicId.equals(memberPublicId);

      const isPassenger = existingByBooking.isPassenger();

      if (!samePassenger || !isPassenger) {
        throw new Error(
          `Journey Boarding integrity conflict for booking "${booking.publicId.value}": the existing participant does not match the booking passenger and role.`,
        );
      }

      return;
    }

    const existingByMember = boarding.findParticipantByMember(memberPublicId);

    if (existingByMember !== undefined) {
      throw new Error(
        `Passenger "${memberPublicId.value}" is already registered in Journey Boarding "${boarding.publicId.value}" under another booking.`,
      );
    }

    const participant = JourneyBoardingParticipantEntity.create({
      boardingId: boarding.publicId,
      memberPublicId,
      bookingPublicId,
      role: JourneyBoardingParticipantRole.passenger(),
      status: JourneyBoardingParticipantStatus.expected(),
    });

    boarding.addParticipant(participant);

    await this.journeyBoardingRepository.save(boarding);
  }

  // ===========================================================================
  // Financial Payment Authorization
  // ===========================================================================

  private async authorizeFinancialPayment(
    booking: JourneyBookingAggregate,
    journey: NonNullable<
      Awaited<ReturnType<JourneyRepository['findByPublicId']>>
    >,
    command: ConfirmJourneyBookingWithPaymentCommand,
    providerFare: number,
    authorizedAt: Date,
  ): Promise<void> {
    // -------------------------------------------------------------------------
    // 1. Resolve Booking Payment
    // -------------------------------------------------------------------------

    const payment = booking.payment;

    if (payment === undefined) {
      throw new Error(
        `Journey Booking "${booking.publicId.value}" does not contain a payment.`,
      );
    }

    const currency = Currency.create(payment.currency.value);

    // Financial expects minor currency units.
    // These values are passed through unchanged.
    const passengerPaymentAmount = payment.amount.value;
    const providerFareAmount = providerFare;

    // -------------------------------------------------------------------------
    // 2. Resolve Passenger Account
    // -------------------------------------------------------------------------

    const passengerOwnerPublicId = FinancialAccountOwnerPublicId.create(
      booking.passengerPublicId.value,
    );

    const passengerAccount =
      await this.financialAccountRepository.findByOwnerPublicId(
        passengerOwnerPublicId,
      );

    if (passengerAccount === null) {
      throw new FinancialAccountNotFoundException(passengerOwnerPublicId.value);
    }

    // -------------------------------------------------------------------------
    // 3. Resolve Provider Account Exactly Once
    // -------------------------------------------------------------------------

    const providerOwnerPublicId = FinancialAccountOwnerPublicId.create(
      journey.providerPublicId.value,
    );

    const providerAccount =
      await this.financialAccountRepository.findByOwnerPublicId(
        providerOwnerPublicId,
      );

    if (providerAccount === null) {
      throw new FinancialAccountNotFoundException(providerOwnerPublicId.value);
    }

    // -------------------------------------------------------------------------
    // 4. Validate Account Currencies Before Changing Either Balance
    // -------------------------------------------------------------------------

    if (!passengerAccount.currency.equals(currency)) {
      throw new Error(
        `Passenger financial account currency does not match booking currency for booking "${booking.publicId.value}".`,
      );
    }

    if (!providerAccount.currency.equals(currency)) {
      throw new Error(
        `Provider financial account currency does not match booking currency for booking "${booking.publicId.value}".`,
      );
    }

    // -------------------------------------------------------------------------
    // 5. Hold the Full Passenger Payment Amount
    // -------------------------------------------------------------------------

    passengerAccount.holdFunds(passengerPaymentAmount, currency, authorizedAt);

    // -------------------------------------------------------------------------
    // 6. Increase Provider Pending Balance by Fare Only
    // -------------------------------------------------------------------------

    providerAccount.increasePending(providerFareAmount, currency, authorizedAt);

    // -------------------------------------------------------------------------
    // 7. Create References for the Passenger HOLD Transaction
    // -------------------------------------------------------------------------

    const passengerAccountReference = FinancialAccountReference.create(
      'FINANCIAL_ACCOUNT',
      passengerAccount.publicId.value,
    );

    const transactionReference = FinancialTransactionReference.create(
      'JOURNEY_BOOKING',
      booking.publicId.value,
    );

    const transactionAmount = Money.create(passengerPaymentAmount, currency);

    // -------------------------------------------------------------------------
    // 8. Record the Passenger's AVAILABLE → HELD Movement
    // -------------------------------------------------------------------------

    const transaction = FinancialTransactionAggregate.create(
      {
        type: FinancialTransactionType.create('HOLD'),
        amount: transactionAmount,
        reference: transactionReference,
      },
      command.correlationId,
      authorizedAt,
    );

    transaction.addEntry(
      {
        account: passengerAccountReference,
        type: FinancialTransactionEntryType.create('DEBIT'),
        balanceType: FinancialBalanceType.create('AVAILABLE'),
        amount: Money.create(passengerPaymentAmount, currency),
      },
      authorizedAt,
    );

    transaction.addEntry(
      {
        account: passengerAccountReference,
        type: FinancialTransactionEntryType.create('CREDIT'),
        balanceType: FinancialBalanceType.create('HELD'),
        amount: Money.create(passengerPaymentAmount, currency),
      },
      authorizedAt,
    );

    transaction.complete(command.correlationId, authorizedAt);

    await this.financialTransactionRepository.save(transaction);

    // -------------------------------------------------------------------------
    // 9. Create the Passenger's Hold Record
    // -------------------------------------------------------------------------

    const holdAmount = FinancialAccountHeldAmount.create(
      passengerPaymentAmount,
    );

    const holdReference = FinancialHoldReference.create(
      'JOURNEY_BOOKING',
      booking.publicId.value,
    );

    const holdEntity = FinancialAccountHoldEntity.create(
      passengerAccount.id,
      passengerAccount.publicId,
      holdAmount,
      currency.toString(),
      holdReference,
    );

    const hold = FinancialAccountHoldAggregate.create(holdEntity);

    hold.setHoldTransactionPublicId(transaction.publicId.value);

    hold.recordCreated(command.correlationId, command.causationId);

    await this.financialAccountHoldRepository.create(hold);

    // -------------------------------------------------------------------------
    // 10. Persist Both Account Balance Changes in the Same Unit of Work
    // -------------------------------------------------------------------------

    await this.financialAccountRepository.save(passengerAccount);

    await this.financialAccountRepository.save(providerAccount);
  }
}
