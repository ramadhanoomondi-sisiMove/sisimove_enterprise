/**
 * -----------------------------------------------------------------------------
 * Financial Disbursements — Get Query Handler
 * -----------------------------------------------------------------------------
 *
 * Application query handler for retrieving Financial Disbursement aggregates.
 *
 * Responsibilities:
 *
 * - Receive collection retrieval criteria.
 * - Delegate collection retrieval to FinancialDisbursementRepository.
 * - Return the matching Financial Disbursement aggregates.
 * - Return the total number of matching records before pagination.
 *
 * Architecture:
 *
 * - The query carries application retrieval criteria.
 * - The repository owns persistence filtering, sorting and pagination.
 * - The Prisma repository owns database access and aggregate rehydration.
 * - The handler coordinates the application query.
 *
 * The handler does NOT:
 *
 * - access Prisma directly;
 * - construct persistence queries;
 * - rehydrate aggregates itself;
 * - apply duplicate in-memory filtering or sorting;
 * - mutate Financial Disbursement aggregates;
 * - execute provider operations;
 * - modify Financial Account balances;
 * - create or post Financial Transactions.
 *
 * -----------------------------------------------------------------------------
 */

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { QueryHandler } from '../../../../foundation/kernel/application/query-handler';

// -----------------------------------------------------------------------------
// Repository
// -----------------------------------------------------------------------------

import type {
  FinancialDisbursementRepository,
  FinancialDisbursementCollectionResult,
} from '../../domain/repositories/financial-disbursement.repository';

// -----------------------------------------------------------------------------
// Query
// -----------------------------------------------------------------------------

import { GetFinancialDisbursementsQuery } from '../queries/get-financial-disbursements.query';

// -----------------------------------------------------------------------------
// Dependency Injection
// -----------------------------------------------------------------------------

import { FINANCIAL_DISBURSEMENT_TOKENS } from '../financial-disbursement.tokens';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class GetFinancialDisbursementsHandler implements QueryHandler<
  GetFinancialDisbursementsQuery,
  FinancialDisbursementCollectionResult
> {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    @Inject(FINANCIAL_DISBURSEMENT_TOKENS.REPOSITORY)
    private readonly repository: FinancialDisbursementRepository,
  ) {}

  // ===========================================================================
  // Execute
  // ===========================================================================

  /**
   * Retrieves Financial Disbursements matching the supplied criteria.
   *
   * The repository returns:
   *
   * - items: matching rehydrated Financial Disbursement aggregates for
   *   the requested page;
   * - totalItems: total matching records before pagination.
   *
   * Pagination and sorting are delegated to the repository.
   */
  public async execute(
    query: GetFinancialDisbursementsQuery,
  ): Promise<FinancialDisbursementCollectionResult> {
    return this.repository.findAll(query.criteria);
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetFinancialDisbursementsHandler;
