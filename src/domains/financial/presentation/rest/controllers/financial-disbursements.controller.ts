// -----------------------------------------------------------------------------
// Financial Disbursements — HTTP Controller
// -----------------------------------------------------------------------------
//
// REST controller for Financial Disbursement operations.
//
// Aggregate:
//
// FinancialDisbursementAggregate
// └── FinancialDisbursementEntity
//     ├── FinancialAccountWithdrawalDestination (immutable snapshot)
//     └── FinancialDisbursementAttemptEntity[]
//
// Controller responsibilities:
//
// - HTTP transport;
// - request DTO validation;
// - conversion of transport primitives into domain value objects;
// - dispatching application commands and queries;
// - mapping application/domain results into REST responses.
//
// Domain lifecycle behavior remains inside:
//
// - FinancialDisbursementAggregate;
// - FinancialDisbursementEntity;
// - FinancialDisbursementAttemptEntity.
//
// Application orchestration remains inside command/query handlers.
//
// Persistence remains behind FinancialDisbursementRepository.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Node
// -----------------------------------------------------------------------------

import { randomUUID } from 'node:crypto';

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import {
  Body,
  Controller,
  Get,
  Inject,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';

// -----------------------------------------------------------------------------
// Swagger
// -----------------------------------------------------------------------------

import { ApiTags } from '@nestjs/swagger';

// -----------------------------------------------------------------------------
// Identity — Authentication & Authorization
// -----------------------------------------------------------------------------

import {
  JwtAuthGuard,
  PermissionsGuard,
  RequirePermissions,
} from '../../../../../foundation/security/auth';

// -----------------------------------------------------------------------------
// Foundation — Application
// -----------------------------------------------------------------------------

import type { CommandHandler } from '../../../../../foundation/kernel/application/command-handler';

import type { QueryHandler } from '../../../../../foundation/kernel/application/query-handler';

// -----------------------------------------------------------------------------
// Application — Tokens
// -----------------------------------------------------------------------------

import { FINANCIAL_DISBURSEMENT_TOKENS } from '../../../application/financial-disbursement.tokens';

// -----------------------------------------------------------------------------
// Application — Commands
// -----------------------------------------------------------------------------

import {
  CancelFinancialDisbursementCommand,
  CompleteFinancialDisbursementCommand,
  CreateFinancialDisbursementCommand,
  FailFinancialDisbursementCommand,
  ProcessFinancialDisbursementCommand,
} from '../../../application/commands';

// -----------------------------------------------------------------------------
// Application — Queries
// -----------------------------------------------------------------------------

import {
  GetFinancialDisbursementAttemptsQuery,
  GetFinancialDisbursementQuery,
  GetFinancialDisbursementsQuery,
} from '../../../application/queries';

// -----------------------------------------------------------------------------
// Domain — Aggregate
// -----------------------------------------------------------------------------

import type { FinancialDisbursementAggregate } from '../../../domain/aggregates/financial-disbursement.aggregate';

// -----------------------------------------------------------------------------
// Domain — Entities
// -----------------------------------------------------------------------------

import type { FinancialDisbursementAttemptEntity } from '../../../domain/entities/financial-disbursement-attempt.entity';

// -----------------------------------------------------------------------------
// Domain — Repository Criteria
// -----------------------------------------------------------------------------

import type {
  FinancialDisbursementCollectionCriteria,
  FinancialDisbursementCollectionResult,
} from '../../../domain/repositories/financial-disbursement.repository';

// -----------------------------------------------------------------------------
// Domain — Value Objects
// -----------------------------------------------------------------------------

import {
  Currency,
  FinancialAccountPublicId,
  FinancialAccountWithdrawalDestination,
  FinancialDisbursementPublicId,
  FinancialDisbursementStatus,
  FinancialDisbursementStatusValue,
  FinancialReferencePublicId,
  FinancialReferenceType,
  Money,
} from '../../../domain/value-objects';

// -----------------------------------------------------------------------------
// Presentation — Request DTOs
// -----------------------------------------------------------------------------

import {
  CancelFinancialDisbursementRequestDto,
  CompleteFinancialDisbursementRequestDto,
  CreateFinancialDisbursementRequestDto,
  FailFinancialDisbursementRequestDto,
  ProcessFinancialDisbursementRequestDto,
} from '../dto/request';

// -----------------------------------------------------------------------------
// Presentation — Query/Param DTOs
// -----------------------------------------------------------------------------

import {
  GetFinancialDisbursementAttemptsQueryDto,
  GetFinancialDisbursementQueryDto,
  GetFinancialDisbursementsQueryDto,
} from '../queries';

// -----------------------------------------------------------------------------
// Presentation — Response Mapper
// -----------------------------------------------------------------------------

import {
  FinancialDisbursementResponseMapper,
  type FinancialDisbursementAttemptResponse,
  type FinancialDisbursementResponse,
} from '../mappers/financial-disbursement-response.mapper';

// =============================================================================
// Collection Response
// =============================================================================

/**
 * REST response for a paginated Financial Disbursement collection.
 *
 * items:
 *   Aggregates mapped into REST response objects for the requested page.
 *
 * totalItems:
 *   Total matching records before pagination.
 */
export interface FinancialDisbursementsCollectionResponse {
  readonly items: FinancialDisbursementResponse[];
  readonly totalItems: number;
}

// =============================================================================
// Controller
// =============================================================================

@ApiTags('Financial Disbursements')
@Controller('financial-disbursements')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class FinancialDisbursementsController {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    // -------------------------------------------------------------------------
    // Command Handlers
    // -------------------------------------------------------------------------

    @Inject(FINANCIAL_DISBURSEMENT_TOKENS.COMMAND_HANDLERS.CREATE)
    private readonly createFinancialDisbursementHandler: CommandHandler<
      CreateFinancialDisbursementCommand,
      FinancialDisbursementAggregate
    >,

    @Inject(FINANCIAL_DISBURSEMENT_TOKENS.COMMAND_HANDLERS.PROCESS)
    private readonly processFinancialDisbursementHandler: CommandHandler<
      ProcessFinancialDisbursementCommand,
      FinancialDisbursementAggregate
    >,

    @Inject(FINANCIAL_DISBURSEMENT_TOKENS.COMMAND_HANDLERS.COMPLETE)
    private readonly completeFinancialDisbursementHandler: CommandHandler<
      CompleteFinancialDisbursementCommand,
      FinancialDisbursementAggregate
    >,

    @Inject(FINANCIAL_DISBURSEMENT_TOKENS.COMMAND_HANDLERS.FAIL)
    private readonly failFinancialDisbursementHandler: CommandHandler<
      FailFinancialDisbursementCommand,
      FinancialDisbursementAggregate
    >,

    @Inject(FINANCIAL_DISBURSEMENT_TOKENS.COMMAND_HANDLERS.CANCEL)
    private readonly cancelFinancialDisbursementHandler: CommandHandler<
      CancelFinancialDisbursementCommand,
      FinancialDisbursementAggregate
    >,

    // -------------------------------------------------------------------------
    // Query Handlers
    // -------------------------------------------------------------------------

    @Inject(FINANCIAL_DISBURSEMENT_TOKENS.QUERY_HANDLERS.GET_ALL)
    private readonly getFinancialDisbursementsHandler: QueryHandler<
      GetFinancialDisbursementsQuery,
      FinancialDisbursementCollectionResult
    >,

    @Inject(FINANCIAL_DISBURSEMENT_TOKENS.QUERY_HANDLERS.GET)
    private readonly getFinancialDisbursementHandler: QueryHandler<
      GetFinancialDisbursementQuery,
      FinancialDisbursementAggregate
    >,

    @Inject(FINANCIAL_DISBURSEMENT_TOKENS.QUERY_HANDLERS.GET_ATTEMPTS)
    private readonly getFinancialDisbursementAttemptsHandler: QueryHandler<
      GetFinancialDisbursementAttemptsQuery,
      readonly FinancialDisbursementAttemptEntity[]
    >,
  ) {}

  // ===========================================================================
  // Queries
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // Get Financial Disbursements
  // ---------------------------------------------------------------------------

  /**
   * Retrieves a filtered and paginated collection of Financial Disbursements.
   *
   * Collection scope:
   *
   * - All source Financial Accounts by default.
   * - Optional status filtering.
   * - Optional source Financial Account filtering.
   * - Optional business reference filtering.
   * - Optional requested-date range.
   * - Explicit sorting.
   * - Pagination.
   *
   * Filtering, sorting, pagination and counting are delegated to the
   * FinancialDisbursementRepository through the application query handler.
   */

  @Get()
  @RequirePermissions('financial-disbursement:read')
  public async getAll(
    @Query() query: GetFinancialDisbursementsQueryDto,
  ): Promise<FinancialDisbursementsCollectionResponse> {
    // -------------------------------------------------------------------------
    // Collection Criteria
    // -------------------------------------------------------------------------

    const criteria: FinancialDisbursementCollectionCriteria = {
      // -----------------------------------------------------------------------
      // Status Filter
      // -----------------------------------------------------------------------

      statuses: query.statuses?.map((status) =>
        FinancialDisbursementStatus.create(
          status as FinancialDisbursementStatusValue,
        ),
      ),

      // -----------------------------------------------------------------------
      // Source Financial Account Filter
      // -----------------------------------------------------------------------

      sourceAccountPublicId:
        query.sourceAccountPublicId !== undefined
          ? new FinancialAccountPublicId(query.sourceAccountPublicId)
          : undefined,

      // -----------------------------------------------------------------------
      // Business Reference Filter
      // -----------------------------------------------------------------------

      reference:
        query.referenceType !== undefined &&
        query.referencePublicId !== undefined
          ? {
              type: FinancialReferenceType.create(query.referenceType),
              publicId: FinancialReferencePublicId.create(
                query.referencePublicId,
              ),
            }
          : undefined,

      // -----------------------------------------------------------------------
      // Requested Date Range
      // -----------------------------------------------------------------------

      requestedFrom:
        query.requestedFrom !== undefined
          ? new Date(query.requestedFrom)
          : undefined,

      requestedTo:
        query.requestedTo !== undefined
          ? new Date(query.requestedTo)
          : undefined,

      // -----------------------------------------------------------------------
      // Pagination
      // -----------------------------------------------------------------------

      skip: query.skip,

      take: query.take,

      // -----------------------------------------------------------------------
      // Sorting
      // -----------------------------------------------------------------------

      sortBy: query.sortBy,

      sortDirection: query.sortDirection,
    };

    // -------------------------------------------------------------------------
    // Application Query
    // -------------------------------------------------------------------------

    const result = await this.getFinancialDisbursementsHandler.execute(
      new GetFinancialDisbursementsQuery(criteria),
    );

    // -------------------------------------------------------------------------
    // REST Response
    // -------------------------------------------------------------------------

    return {
      items: result.items.map((aggregate) =>
        FinancialDisbursementResponseMapper.toResponse(aggregate),
      ),

      totalItems: result.totalItems,
    };
  }

  // ---------------------------------------------------------------------------
  // Get Financial Disbursement Attempts
  // ---------------------------------------------------------------------------

  // This route MUST remain before the generic /:disbursementPublicId route.

  @Get(':disbursementPublicId/attempts')
  @RequirePermissions('financial-disbursement:read')
  public async getAttempts(
    @Param() params: GetFinancialDisbursementAttemptsQueryDto,
  ): Promise<FinancialDisbursementAttemptResponse[]> {
    const attempts = await this.getFinancialDisbursementAttemptsHandler.execute(
      new GetFinancialDisbursementAttemptsQuery(
        new FinancialDisbursementPublicId(params.disbursementPublicId),
      ),
    );

    return FinancialDisbursementResponseMapper.fromAttempts(attempts);
  }

  // ---------------------------------------------------------------------------
  // Get Financial Disbursement
  // ---------------------------------------------------------------------------

  @Get(':disbursementPublicId')
  @RequirePermissions('financial-disbursement:read')
  public async get(
    @Param() params: GetFinancialDisbursementQueryDto,
  ): Promise<FinancialDisbursementResponse> {
    const aggregate = await this.getFinancialDisbursementHandler.execute(
      new GetFinancialDisbursementQuery(
        new FinancialDisbursementPublicId(params.disbursementPublicId),
      ),
    );

    return FinancialDisbursementResponseMapper.toResponse(aggregate);
  }

  // ===========================================================================
  // Commands
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // Create Financial Disbursement
  // ---------------------------------------------------------------------------

  @Post()
  @RequirePermissions('financial-disbursement:create')
  public async create(
    @Body() dto: CreateFinancialDisbursementRequestDto,
  ): Promise<FinancialDisbursementResponse> {
    // -------------------------------------------------------------------------
    // Amount
    // -------------------------------------------------------------------------

    const currency = Currency.create(dto.currency);

    const amount = Money.create(dto.amount, currency);

    // -------------------------------------------------------------------------
    // Optional Business Reference
    // -------------------------------------------------------------------------

    const referenceType =
      dto.referenceType !== undefined
        ? FinancialReferenceType.create(dto.referenceType)
        : undefined;

    const referencePublicId =
      dto.referencePublicId !== undefined
        ? FinancialReferencePublicId.create(dto.referencePublicId)
        : undefined;

    // -------------------------------------------------------------------------
    // Immutable Withdrawal Destination Snapshot
    // -------------------------------------------------------------------------

    const destination = FinancialAccountWithdrawalDestination.create(
      dto.destinationType,
      dto.destinationValue,
    );

    // -------------------------------------------------------------------------
    // Application Command
    // -------------------------------------------------------------------------

    const aggregate = await this.createFinancialDisbursementHandler.execute(
      new CreateFinancialDisbursementCommand(
        new FinancialAccountPublicId(dto.sourceAccountPublicId),
        destination,
        amount,
        referenceType,
        referencePublicId,
        randomUUID(),
      ),
    );

    return FinancialDisbursementResponseMapper.toResponse(aggregate);
  }

  // ---------------------------------------------------------------------------
  // Process Financial Disbursement
  // ---------------------------------------------------------------------------

  @Post('process')
  @RequirePermissions('financial-disbursement:process')
  public async process(
    @Body() dto: ProcessFinancialDisbursementRequestDto,
  ): Promise<FinancialDisbursementResponse> {
    const aggregate = await this.processFinancialDisbursementHandler.execute(
      new ProcessFinancialDisbursementCommand(
        new FinancialDisbursementPublicId(dto.disbursementPublicId),
        randomUUID(),
      ),
    );

    return FinancialDisbursementResponseMapper.toResponse(aggregate);
  }

  // ---------------------------------------------------------------------------
  // Complete Financial Disbursement
  // ---------------------------------------------------------------------------

  @Post('complete')
  @RequirePermissions('financial-disbursement:complete')
  public async complete(
    @Body() dto: CompleteFinancialDisbursementRequestDto,
  ): Promise<FinancialDisbursementResponse> {
    const aggregate = await this.completeFinancialDisbursementHandler.execute(
      new CompleteFinancialDisbursementCommand(
        new FinancialDisbursementPublicId(dto.disbursementPublicId),
        randomUUID(),
      ),
    );

    return FinancialDisbursementResponseMapper.toResponse(aggregate);
  }

  // ---------------------------------------------------------------------------
  // Fail Financial Disbursement
  // ---------------------------------------------------------------------------

  @Post('fail')
  @RequirePermissions('financial-disbursement:fail')
  public async fail(
    @Body() dto: FailFinancialDisbursementRequestDto,
  ): Promise<FinancialDisbursementResponse> {
    const aggregate = await this.failFinancialDisbursementHandler.execute(
      new FailFinancialDisbursementCommand(
        new FinancialDisbursementPublicId(dto.disbursementPublicId),
        dto.reason,
        randomUUID(),
      ),
    );

    return FinancialDisbursementResponseMapper.toResponse(aggregate);
  }

  // ---------------------------------------------------------------------------
  // Cancel Financial Disbursement
  // ---------------------------------------------------------------------------

  @Post('cancel')
  @RequirePermissions('financial-disbursement:cancel')
  public async cancel(
    @Body() dto: CancelFinancialDisbursementRequestDto,
  ): Promise<FinancialDisbursementResponse> {
    const aggregate = await this.cancelFinancialDisbursementHandler.execute(
      new CancelFinancialDisbursementCommand(
        new FinancialDisbursementPublicId(dto.disbursementPublicId),
        randomUUID(),
      ),
    );

    return FinancialDisbursementResponseMapper.toResponse(aggregate);
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default FinancialDisbursementsController;
