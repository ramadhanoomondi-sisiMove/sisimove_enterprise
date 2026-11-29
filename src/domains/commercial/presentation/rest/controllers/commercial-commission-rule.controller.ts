
// -----------------------------------------------------------------------------
// Commercial Commission Rule — HTTP Controller
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Node.js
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

import { COMMERCIAL_COMMISSION_RULE_TOKENS } from '../../../application/commercial-commission-rule.tokens';

// -----------------------------------------------------------------------------
// Application — Commands
// -----------------------------------------------------------------------------

import {
  ActivateCommercialCommissionRuleCommand,
  CreateCommercialCommissionRuleCommand,
  DeactivateCommercialCommissionRuleCommand,
  UpdateCommercialCommissionRuleCommand,
} from '../../../application/commands';

// -----------------------------------------------------------------------------
// Application — Queries
// -----------------------------------------------------------------------------

import {
  GetActiveCommercialCommissionRuleQuery,
  GetCommercialCommissionRuleByTypeQuery,
  GetCommercialCommissionRuleQuery,
  ListCommercialCommissionRulesQuery,
} from '../../../application/queries';

// -----------------------------------------------------------------------------
// Domain — Aggregates
// -----------------------------------------------------------------------------

import type { CommercialCommissionRuleAggregate } from '../../../domain/aggregates/commercial-commission-rule.aggregate';

// -----------------------------------------------------------------------------
// Domain — Entities
// -----------------------------------------------------------------------------

import type { CommercialCommissionRuleEntity } from '../../../domain/entities/commercial-commission-rule.entity';

// -----------------------------------------------------------------------------
// Domain — Value Objects
// -----------------------------------------------------------------------------

import {
  CommercialCommissionPercentage,
  CommercialCommissionRuleEffectiveFrom,
  CommercialCommissionRuleEffectiveTo,
  CommercialCommissionRulePublicId,
  CommercialCommissionRuleVersion,
  CommercialCommissionType,
} from '../../../domain/value-objects';

// -----------------------------------------------------------------------------
// Presentation — Request DTOs
// -----------------------------------------------------------------------------

import {
  ActivateCommercialCommissionRuleDto,
  CreateCommercialCommissionRuleDto,
  DeactivateCommercialCommissionRuleDto,
  UpdateCommercialCommissionRuleDto,
} from '../dto/request';

// -----------------------------------------------------------------------------
// Presentation — Query DTOs
// -----------------------------------------------------------------------------

import {
  GetActiveCommercialCommissionRuleQueryDto,
  GetCommercialCommissionRuleByTypeQueryDto,
} from '../dto/query';

// -----------------------------------------------------------------------------
// Presentation — Response Mapper
// -----------------------------------------------------------------------------

import { CommercialCommissionRuleResponseMapper } from '../mappers/commercial-commission-rule.response.mapper';

import type { CommercialCommissionRuleResponse } from '../mappers/commercial-commission-rule.response.mapper';

// -----------------------------------------------------------------------------
// Controller
// -----------------------------------------------------------------------------

@ApiTags('Commercial Commission Rules')
@Controller('commercial-commission-rules')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class CommercialCommissionRuleController {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    // -------------------------------------------------------------------------
    // Command Handlers
    // -------------------------------------------------------------------------

    @Inject(COMMERCIAL_COMMISSION_RULE_TOKENS.COMMAND_HANDLERS.CREATE)
    private readonly createCommercialCommissionRuleHandler: CommandHandler<
      CreateCommercialCommissionRuleCommand,
      CommercialCommissionRuleAggregate
    >,

    @Inject(COMMERCIAL_COMMISSION_RULE_TOKENS.COMMAND_HANDLERS.ACTIVATE)
    private readonly activateCommercialCommissionRuleHandler: CommandHandler<
      ActivateCommercialCommissionRuleCommand,
      CommercialCommissionRuleAggregate
    >,

    @Inject(COMMERCIAL_COMMISSION_RULE_TOKENS.COMMAND_HANDLERS.UPDATE)
    private readonly updateCommercialCommissionRuleHandler: CommandHandler<
      UpdateCommercialCommissionRuleCommand,
      CommercialCommissionRuleAggregate
    >,

    @Inject(COMMERCIAL_COMMISSION_RULE_TOKENS.COMMAND_HANDLERS.DEACTIVATE)
    private readonly deactivateCommercialCommissionRuleHandler: CommandHandler<
      DeactivateCommercialCommissionRuleCommand,
      CommercialCommissionRuleAggregate
    >,

    // -------------------------------------------------------------------------
    // Query Handlers
    // -------------------------------------------------------------------------

    @Inject(COMMERCIAL_COMMISSION_RULE_TOKENS.QUERY_HANDLERS.GET)
    private readonly getCommercialCommissionRuleHandler: QueryHandler<
      GetCommercialCommissionRuleQuery,
      CommercialCommissionRuleAggregate | null
    >,

    @Inject(COMMERCIAL_COMMISSION_RULE_TOKENS.QUERY_HANDLERS.GET_BY_TYPE)
    private readonly getCommercialCommissionRuleByTypeHandler: QueryHandler<
      GetCommercialCommissionRuleByTypeQuery,
      CommercialCommissionRuleAggregate | null
    >,

    @Inject(COMMERCIAL_COMMISSION_RULE_TOKENS.QUERY_HANDLERS.GET_ACTIVE)
    private readonly getActiveCommercialCommissionRuleHandler: QueryHandler<
      GetActiveCommercialCommissionRuleQuery,
      CommercialCommissionRuleAggregate | null
    >,

    @Inject(COMMERCIAL_COMMISSION_RULE_TOKENS.QUERY_HANDLERS.LIST)
    private readonly listCommercialCommissionRulesHandler: QueryHandler<
      ListCommercialCommissionRulesQuery,
      CommercialCommissionRuleEntity[]
    >,
  ) {}

  // ===========================================================================
  // Queries
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // List Commercial Commission Rules
  // ---------------------------------------------------------------------------

  @Get()
  @RequirePermissions('admin:read')
  public async list(): Promise<CommercialCommissionRuleResponse[]> {
    const rules = await this.listCommercialCommissionRulesHandler.execute(
      new ListCommercialCommissionRulesQuery(),
    );

    return CommercialCommissionRuleResponseMapper.fromEntities(rules);
  }

  // ---------------------------------------------------------------------------
  // Get Active Commercial Commission Rule
  // ---------------------------------------------------------------------------

  @Get('active')
  @RequirePermissions('admin:read')
  public async getActive(
    @Query() dto: GetActiveCommercialCommissionRuleQueryDto,
  ): Promise<CommercialCommissionRuleResponse | null> {
    const aggregate =
      await this.getActiveCommercialCommissionRuleHandler.execute(
        new GetActiveCommercialCommissionRuleQuery(
          CommercialCommissionType.create(dto.type),
        ),
      );

    return aggregate
      ? CommercialCommissionRuleResponseMapper.toResponse(aggregate)
      : null;
  }

  // ---------------------------------------------------------------------------
  // Get Commercial Commission Rule By Type
  // ---------------------------------------------------------------------------

  @Get('by-type')
  @RequirePermissions('admin:read')
  public async getByType(
    @Query() dto: GetCommercialCommissionRuleByTypeQueryDto,
  ): Promise<CommercialCommissionRuleResponse | null> {
    const aggregate =
      await this.getCommercialCommissionRuleByTypeHandler.execute(
        new GetCommercialCommissionRuleByTypeQuery(
          CommercialCommissionType.create(dto.type),
        ),
      );

    return aggregate
      ? CommercialCommissionRuleResponseMapper.toResponse(aggregate)
      : null;
  }

  // ---------------------------------------------------------------------------
  // Get Commercial Commission Rule By Public ID
  // ---------------------------------------------------------------------------

  @Get(':commercialCommissionRulePublicId')
  @RequirePermissions('admin:read')
  public async get(
    @Param('commercialCommissionRulePublicId')
    commercialCommissionRulePublicId: string,
  ): Promise<CommercialCommissionRuleResponse | null> {
    const aggregate = await this.getCommercialCommissionRuleHandler.execute(
      new GetCommercialCommissionRuleQuery(
        new CommercialCommissionRulePublicId(commercialCommissionRulePublicId),
      ),
    );

    return aggregate
      ? CommercialCommissionRuleResponseMapper.toResponse(aggregate)
      : null;
  }

  // ===========================================================================
  // Commands
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // Create Commercial Commission Rule
  // ---------------------------------------------------------------------------

  @Post()
  @RequirePermissions('admin:read')
  public async create(
    @Body() dto: CreateCommercialCommissionRuleDto,
  ): Promise<CommercialCommissionRuleResponse> {
    const aggregate = await this.createCommercialCommissionRuleHandler.execute(
      new CreateCommercialCommissionRuleCommand(
        CommercialCommissionType.create(dto.type),

        CommercialCommissionPercentage.create(dto.percentage),

        CommercialCommissionRuleEffectiveFrom.create(dto.effectiveFrom),

        dto.effectiveTo !== undefined
          ? CommercialCommissionRuleEffectiveTo.create(dto.effectiveTo)
          : undefined,

        CommercialCommissionRuleVersion.create(dto.version),

        randomUUID(),
        dto.causationId,
      ),
    );

    return CommercialCommissionRuleResponseMapper.toResponse(aggregate);
  }

  // ---------------------------------------------------------------------------
  // Update Commercial Commission Rule
  // ---------------------------------------------------------------------------

  @Post(':commercialCommissionRulePublicId/update')
  @RequirePermissions('admin:read')
  public async update(
    @Param('commercialCommissionRulePublicId')
    commercialCommissionRulePublicId: string,
    @Body() dto: UpdateCommercialCommissionRuleDto,
  ): Promise<CommercialCommissionRuleResponse> {
    const aggregate = await this.updateCommercialCommissionRuleHandler.execute(
      new UpdateCommercialCommissionRuleCommand(
        new CommercialCommissionRulePublicId(commercialCommissionRulePublicId),

        CommercialCommissionType.create(dto.type),

        CommercialCommissionPercentage.create(dto.percentage),

        CommercialCommissionRuleEffectiveFrom.create(dto.effectiveFrom),

        dto.effectiveTo !== undefined
          ? CommercialCommissionRuleEffectiveTo.create(dto.effectiveTo)
          : undefined,

        CommercialCommissionRuleVersion.create(dto.version),

        new Date(dto.updatedAt),

        randomUUID(),
        dto.causationId,
      ),
    );

    return CommercialCommissionRuleResponseMapper.toResponse(aggregate);
  }

  // ---------------------------------------------------------------------------
  // Activate Commercial Commission Rule
  // ---------------------------------------------------------------------------

  @Post(':commercialCommissionRulePublicId/activate')
  @RequirePermissions('admin:read')
  public async activate(
    @Param('commercialCommissionRulePublicId')
    commercialCommissionRulePublicId: string,
    @Body() dto: ActivateCommercialCommissionRuleDto,
  ): Promise<CommercialCommissionRuleResponse> {
    const aggregate =
      await this.activateCommercialCommissionRuleHandler.execute(
        new ActivateCommercialCommissionRuleCommand(
          new CommercialCommissionRulePublicId(
            commercialCommissionRulePublicId,
          ),
          new Date(dto.activatedAt),
          randomUUID(),
          dto.causationId,
        ),
      );

    return CommercialCommissionRuleResponseMapper.toResponse(aggregate);
  }

  // ---------------------------------------------------------------------------
  // Deactivate Commercial Commission Rule
  // ---------------------------------------------------------------------------

  @Post(':commercialCommissionRulePublicId/deactivate')
  @RequirePermissions('admin:read')
  public async deactivate(
    @Param('commercialCommissionRulePublicId')
    commercialCommissionRulePublicId: string,
    @Body() dto: DeactivateCommercialCommissionRuleDto,
  ): Promise<CommercialCommissionRuleResponse> {
    const aggregate =
      await this.deactivateCommercialCommissionRuleHandler.execute(
        new DeactivateCommercialCommissionRuleCommand(
          new CommercialCommissionRulePublicId(
            commercialCommissionRulePublicId,
          ),
          new Date(dto.deactivatedAt),
          randomUUID(),
          dto.causationId,
        ),
      );

    return CommercialCommissionRuleResponseMapper.toResponse(aggregate);
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default CommercialCommissionRuleController;
