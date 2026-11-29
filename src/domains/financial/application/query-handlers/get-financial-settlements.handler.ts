// -----------------------------------------------------------------------------
// Financial Settlements — Get Query Handler
// -----------------------------------------------------------------------------
//
// Application query handler responsible for retrieving all Financial
// Settlement aggregates.
//
// Aggregate:
//
// FinancialSettlementAggregate
// └── FinancialSettlementEntity
//     └── FinancialSettlementItemEntity[]
//         └── FinancialSettlementAllocationEntity[]
//
// Responsibilities:
//
// 1. Retrieve all Financial Settlement aggregates.
// 2. Return the retrieved aggregates.
//
// The repository is responsible for:
// - Loading the complete aggregate graph.
// - Rehydrating aggregate instances.
// - Ordering settlements by creation date, newest first.
//
// The handler does NOT:
//
// - modify Financial Settlements;
// - modify Settlement Items;
// - perform lifecycle transitions;
// - allocate Settlement Items;
// - complete settlements;
// - fail settlements;
// - cancel settlements;
// - create domain events;
// - modify Financial Account balances;
// - create Financial Transactions;
// - execute disbursements;
// - perform accounting.
//
// Query behavior belongs to the application layer.
// Aggregate rehydration belongs to the repository.
// Domain behavior remains inside FinancialSettlementAggregate.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Application — Tokens
// -----------------------------------------------------------------------------

import { FINANCIAL_SETTLEMENT_TOKENS } from '../financial-settlement.tokens';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { QueryHandler } from '../../../../foundation/kernel/application/query-handler';

// -----------------------------------------------------------------------------
// Query
// -----------------------------------------------------------------------------

import type { GetFinancialSettlementsQuery } from '../queries/get-financial-settlements.query';

// -----------------------------------------------------------------------------
// Aggregate
// -----------------------------------------------------------------------------

import type { FinancialSettlementAggregate } from '../../domain/aggregates/financial-settlement.aggregate';

// -----------------------------------------------------------------------------
// Repository
// -----------------------------------------------------------------------------

import type { FinancialSettlementRepository } from '../../domain/repositories/financial-settlement.repository';

// -----------------------------------------------------------------------------
// Handler
// -----------------------------------------------------------------------------

/**
 * Handles retrieval of all Financial Settlement aggregates.
 *
 * The repository rehydrates each complete aggregate:
 *
 * FinancialSettlementAggregate
 * └── FinancialSettlementEntity
 *     └── FinancialSettlementItemEntity[]
 *         └── FinancialSettlementAllocationEntity[]
 */
@Injectable()
export class GetFinancialSettlementsHandler implements QueryHandler<
  GetFinancialSettlementsQuery,
  readonly FinancialSettlementAggregate[]
> {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    @Inject(FINANCIAL_SETTLEMENT_TOKENS.REPOSITORY)
    private readonly repository: FinancialSettlementRepository,
  ) {}

  // ===========================================================================
  // Execute
  // ===========================================================================

  public async execute(
    query: GetFinancialSettlementsQuery,
  ): Promise<readonly FinancialSettlementAggregate[]> {
    // -------------------------------------------------------------------------
    // 1. Acknowledge query parameter
    // -------------------------------------------------------------------------
    //
    // The query currently carries no implemented retrieval options.
    //
    // The parameter remains mandatory because it is part of the QueryHandler
    // contract.
    //
    // -------------------------------------------------------------------------

    void query;

    // -------------------------------------------------------------------------
    // 2. Retrieve all Financial Settlement aggregates
    // -------------------------------------------------------------------------

    const aggregates = await this.repository.findAll();

    // -------------------------------------------------------------------------
    // 3. Return aggregates
    // -------------------------------------------------------------------------

    return aggregates;
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetFinancialSettlementsHandler;
