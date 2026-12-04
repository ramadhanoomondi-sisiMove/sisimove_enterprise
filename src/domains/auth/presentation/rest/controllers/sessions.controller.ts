// -----------------------------------------------------------------------------
// Session — HTTP Controller
// -----------------------------------------------------------------------------
//
// REST controller for Session aggregate operations.
//
// Responsibilities:
// - HTTP transport and DTO binding;
// - authenticated principal extraction;
// - transport-to-domain value-object conversion;
// - command/query construction and dispatch;
// - response mapping.
//
// Session business rules remain in the domain and application layers.
// Token security workflows remain in their respective application handlers.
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
  BadRequestException,
  Body,
  Controller,
  Get,
  Inject,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';

// -----------------------------------------------------------------------------
// Swagger
// -----------------------------------------------------------------------------

import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';

// -----------------------------------------------------------------------------
// Express
// -----------------------------------------------------------------------------

import type { Request } from 'express';

// -----------------------------------------------------------------------------
// Foundation — Security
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

import { AUTH_TOKENS } from '../../../application/auth.tokens';

// -----------------------------------------------------------------------------
// Application — Commands
// -----------------------------------------------------------------------------

import {
  CreateSessionCommand,
  ExpireSessionCommand,
  RefreshSessionCommand,
  RevokeSessionCommand,
} from '../../../application/commands';

// -----------------------------------------------------------------------------
// Application — Handlers
// -----------------------------------------------------------------------------

import type { RefreshSessionResult } from '../../../application/command-handlers/refresh-session.handler';

// -----------------------------------------------------------------------------
// Application — Queries
// -----------------------------------------------------------------------------

import {
  GetActiveSessionsQuery,
  GetSessionQuery,
  GetSessionsQuery,
} from '../../../application/queries';

// -----------------------------------------------------------------------------
// Domain — Aggregate
// -----------------------------------------------------------------------------

import type { SessionAggregate } from '../../../domain/aggregates/session.aggregate';

// -----------------------------------------------------------------------------
// Domain — Value Objects
// -----------------------------------------------------------------------------

import {
  SessionAuthenticatedAt,
  SessionCity,
  SessionCountryCode,
  SessionDevicePublicId,
  SessionExpiresAt,
  SessionIdentityPublicId,
  SessionIpAddress,
  SessionLastActivityAt,
  SessionPublicId,
  SessionRefreshTokenHash,
  SessionRevocationReason,
  SessionRevocationReasonValue,
  SessionRevokedAt,
  SessionTokenFamilyPublicId,
  SessionUserAgent,
} from '../../../domain/value-objects';

// -----------------------------------------------------------------------------
// Presentation — Request DTOs
// -----------------------------------------------------------------------------

import {
  CreateSessionRequestDto,
  ExpireSessionRequestDto,
  RefreshSessionRequestDto,
  RevokeSessionRequestDto,
} from '../dto/request';

// -----------------------------------------------------------------------------
// Presentation — Query DTOs
// -----------------------------------------------------------------------------

import { GetSessionQueryDto, GetSessionsQueryDto } from '../queries';

// -----------------------------------------------------------------------------
// Presentation — Response
// -----------------------------------------------------------------------------

import type { SessionResponse } from '../mappers/session.response.mapper';

import { SessionResponseMapper } from '../mappers/session.response.mapper';

// =============================================================================
// Types
// =============================================================================

interface AuthenticatedSessionPrincipal {
  readonly identityPublicId?: unknown;
  readonly sessionPublicId?: unknown;
}

// =============================================================================
// Controller
// =============================================================================

@ApiTags('Sessions')
@Controller('sessions')
export class SessionsController {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    // -------------------------------------------------------------------------
    // Command Handlers
    // -------------------------------------------------------------------------

    @Inject(AUTH_TOKENS.COMMAND_HANDLERS.CREATE_SESSION)
    private readonly createSessionHandler: CommandHandler<
      CreateSessionCommand,
      SessionAggregate
    >,

    @Inject(AUTH_TOKENS.COMMAND_HANDLERS.REFRESH_SESSION)
    private readonly refreshSessionHandler: CommandHandler<
      RefreshSessionCommand,
      RefreshSessionResult
    >,

    @Inject(AUTH_TOKENS.COMMAND_HANDLERS.REVOKE_SESSION)
    private readonly revokeSessionHandler: CommandHandler<
      RevokeSessionCommand,
      SessionAggregate
    >,

    @Inject(AUTH_TOKENS.COMMAND_HANDLERS.EXPIRE_SESSION)
    private readonly expireSessionHandler: CommandHandler<
      ExpireSessionCommand,
      SessionAggregate
    >,

    // -------------------------------------------------------------------------
    // Query Handlers
    // -------------------------------------------------------------------------

    @Inject(AUTH_TOKENS.QUERY_HANDLERS.GET_SESSION)
    private readonly getSessionHandler: QueryHandler<
      GetSessionQuery,
      SessionAggregate | null
    >,

    @Inject(AUTH_TOKENS.QUERY_HANDLERS.GET_SESSIONS)
    private readonly getSessionsHandler: QueryHandler<
      GetSessionsQuery,
      SessionAggregate[]
    >,

    @Inject(AUTH_TOKENS.QUERY_HANDLERS.GET_ACTIVE_SESSIONS)
    private readonly getActiveSessionsHandler: QueryHandler<
      GetActiveSessionsQuery,
      SessionAggregate[]
    >,
  ) {}

  // ===========================================================================
  // Session Queries
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // Get Active Sessions
  // ---------------------------------------------------------------------------

  @Get('active')
  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'List active sessions',
    description:
      'Returns active sessions belonging to the authenticated identity.',
  })
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermissions('admin:read')
  public async getActive(@Req() request: Request): Promise<SessionResponse[]> {
    const identityPublicId = this.getAuthenticatedIdentityPublicId(request);

    const query = new GetActiveSessionsQuery(identityPublicId);

    const aggregates = await this.getActiveSessionsHandler.execute(query);

    return aggregates.map((aggregate) =>
      SessionResponseMapper.toResponse(aggregate),
    );
  }

  // ---------------------------------------------------------------------------
  // Get Session By Public ID
  // ---------------------------------------------------------------------------

  @Get(':sessionPublicId')
  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Get session',
    description: 'Retrieves a Session by its public ID.',
  })
  @ApiParam({
    name: 'sessionPublicId',
    type: String,
    required: true,
    description: 'Public ID of the Session.',
    example: 'SES-8VBLAO',
  })
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermissions('session:read')
  public async get(
    @Param() dto: GetSessionQueryDto,
  ): Promise<SessionResponse | null> {
    const query = new GetSessionQuery(new SessionPublicId(dto.sessionPublicId));

    const aggregate = await this.getSessionHandler.execute(query);

    if (aggregate === null) {
      return null;
    }

    return SessionResponseMapper.toResponse(aggregate);
  }

  // ---------------------------------------------------------------------------
  // Get Sessions
  // ---------------------------------------------------------------------------

  @Get()
  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'List sessions',
    description:
      'Returns sessions across the platform, optionally scoped to an identity.',
  })
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermissions('admin:read')
  public async getMany(
    @Query() dto: GetSessionsQueryDto,
  ): Promise<SessionResponse[]> {
    const query =
      dto.identityPublicId !== undefined
        ? new GetSessionsQuery({
            identityPublicId: new SessionIdentityPublicId(dto.identityPublicId),
          })
        : new GetSessionsQuery({});

    const aggregates = await this.getSessionsHandler.execute(query);

    return aggregates.map((aggregate) =>
      SessionResponseMapper.toResponse(aggregate),
    );
  }

  // ===========================================================================
  // Administrative Session Commands
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // Create Session
  // ---------------------------------------------------------------------------

  @Post()
  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Create session',
    description:
      'Creates a Session through an explicitly authorized Session-management operation. Normal Session creation should occur inside the authentication workflow.',
  })
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermissions('admin:read')
  public async create(
    @Body() dto: CreateSessionRequestDto,
  ): Promise<SessionResponse> {
    const command = new CreateSessionCommand({
      identityPublicId: new SessionIdentityPublicId(dto.identityPublicId),

      devicePublicId:
        dto.devicePublicId !== undefined
          ? new SessionDevicePublicId(dto.devicePublicId)
          : undefined,

      refreshTokenHash: SessionRefreshTokenHash.create(dto.refreshTokenHash),

      tokenFamilyPublicId: new SessionTokenFamilyPublicId(
        dto.tokenFamilyPublicId,
      ),

      ipAddress:
        dto.ipAddress !== undefined
          ? SessionIpAddress.create(dto.ipAddress)
          : undefined,

      userAgent:
        dto.userAgent !== undefined
          ? SessionUserAgent.create(dto.userAgent)
          : undefined,

      countryCode:
        dto.countryCode !== undefined
          ? SessionCountryCode.create(dto.countryCode)
          : undefined,

      city: dto.city !== undefined ? SessionCity.create(dto.city) : undefined,

      authenticatedAt: SessionAuthenticatedAt.create(
        new Date(dto.authenticatedAt),
      ),

      lastActivityAt: SessionLastActivityAt.create(
        new Date(dto.lastActivityAt),
      ),

      expiresAt: SessionExpiresAt.create(new Date(dto.expiresAt)),

      correlationId: randomUUID(),

      ...(dto.causationId !== undefined
        ? {
            causationId: dto.causationId,
          }
        : {}),
    });

    const aggregate = await this.createSessionHandler.execute(command);

    return SessionResponseMapper.toResponse(aggregate);
  }

  // ===========================================================================
  // Authenticated Session Lifecycle
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // Logout
  // ---------------------------------------------------------------------------

  @Post('logout')
  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Log out',
    description:
      'Revokes the Session associated with the authenticated access token. The client does not provide a Session public ID or revocation reason.',
  })
  @UseGuards(JwtAuthGuard)
  public async logout(@Req() request: Request): Promise<{ success: true }> {
    const sessionPublicId = this.getAuthenticatedSessionPublicId(request);

    const command = new RevokeSessionCommand(
      sessionPublicId,
      SessionRevokedAt.create(new Date()),
      SessionRevocationReason.create(SessionRevocationReason.USER_LOGOUT),
      randomUUID(),
    );

    await this.revokeSessionHandler.execute(command);

    return { success: true };
  }

  // ---------------------------------------------------------------------------
  // Refresh Session
  // ---------------------------------------------------------------------------

  @Post(':sessionPublicId/refresh')
  @ApiOperation({
    summary: 'Refresh session',
    description:
      'Refreshes a Session using its refresh-token credential. This endpoint does not use access-token authentication or Session-management permissions.',
  })
  @ApiParam({
    name: 'sessionPublicId',
    type: String,
    required: true,
    description: 'Public ID of the Session being refreshed.',
    example: 'SES-8VBLAO',
  })
  public async refresh(
    @Param('sessionPublicId') sessionPublicId: string,
    @Body() dto: RefreshSessionRequestDto,
  ): Promise<RefreshSessionResult> {
    const command = new RefreshSessionCommand(
      new SessionPublicId(sessionPublicId),

      // Preserve the raw refresh token exactly as supplied.
      dto.refreshToken,

      SessionLastActivityAt.create(new Date(dto.lastActivityAt)),

      randomUUID(),

      ...(dto.causationId !== undefined ? [dto.causationId] : []),
    );

    return this.refreshSessionHandler.execute(command);
  }

  // ===========================================================================
  // Authorized Session Management
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // Revoke Session
  // ---------------------------------------------------------------------------

  @Patch(':sessionPublicId/revoke')
  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Revoke session',
    description:
      'Revokes a Session through an authorized security-management operation.',
  })
  @ApiParam({
    name: 'sessionPublicId',
    type: String,
    required: true,
    description: 'Public ID of the Session to revoke.',
    example: 'SES-8VBLAO',
  })
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermissions('admin:read')
  public async revoke(
    @Param('sessionPublicId') sessionPublicId: string,
    @Body() dto: RevokeSessionRequestDto,
  ): Promise<SessionResponse> {
    const command = new RevokeSessionCommand(
      new SessionPublicId(sessionPublicId),

      SessionRevokedAt.create(new Date(dto.revokedAt)),

      SessionRevocationReason.create(
        this.toSessionRevocationReasonValue(dto.reason),
      ),

      randomUUID(),

      ...(dto.causationId !== undefined ? [dto.causationId] : []),
    );

    const aggregate = await this.revokeSessionHandler.execute(command);

    return SessionResponseMapper.toResponse(aggregate);
  }

  // ---------------------------------------------------------------------------
  // Expire Session
  // ---------------------------------------------------------------------------

  @Patch(':sessionPublicId/expire')
  @ApiBearerAuth('access-token')
  @ApiOperation({
    summary: 'Expire session',
    description:
      'Expires a Session through an authorized security-management operation.',
  })
  @ApiParam({
    name: 'sessionPublicId',
    type: String,
    required: true,
    description: 'Public ID of the Session to expire.',
    example: 'SES-8VBLAO',
  })
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermissions('admin:read')
  public async expire(
    @Param('sessionPublicId') sessionPublicId: string,
    @Body() dto: ExpireSessionRequestDto,
  ): Promise<SessionResponse> {
    const command = new ExpireSessionCommand(
      new SessionPublicId(sessionPublicId),

      new Date(dto.referenceDate),

      randomUUID(),

      ...(dto.causationId !== undefined ? [dto.causationId] : []),
    );

    const aggregate = await this.expireSessionHandler.execute(command);

    return SessionResponseMapper.toResponse(aggregate);
  }

  // ===========================================================================
  // Private Helpers
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // Authenticated Principal
  // ---------------------------------------------------------------------------

  private getAuthenticatedPrincipal(
    request: Request,
  ): AuthenticatedSessionPrincipal {
    return request.user as AuthenticatedSessionPrincipal;
  }

  // ---------------------------------------------------------------------------
  // Authenticated Identity
  // ---------------------------------------------------------------------------

  private getAuthenticatedIdentityPublicId(
    request: Request,
  ): SessionIdentityPublicId {
    const user = this.getAuthenticatedPrincipal(request);

    if (
      typeof user.identityPublicId !== 'string' ||
      user.identityPublicId.trim().length === 0
    ) {
      throw new UnauthorizedException(
        'Authenticated principal does not contain identityPublicId.',
      );
    }

    return new SessionIdentityPublicId(user.identityPublicId.trim());
  }

  // ---------------------------------------------------------------------------
  // Authenticated Session
  // ---------------------------------------------------------------------------

  private getAuthenticatedSessionPublicId(request: Request): SessionPublicId {
    const user = this.getAuthenticatedPrincipal(request);

    if (
      typeof user.sessionPublicId !== 'string' ||
      user.sessionPublicId.trim().length === 0
    ) {
      throw new UnauthorizedException(
        'Authenticated principal does not contain sessionPublicId.',
      );
    }

    return new SessionPublicId(user.sessionPublicId.trim());
  }

  // ---------------------------------------------------------------------------
  // Session Revocation Reason
  // ---------------------------------------------------------------------------

  private toSessionRevocationReasonValue(
    value: string,
  ): SessionRevocationReasonValue {
    switch (value) {
      case SessionRevocationReason.USER_LOGOUT:
        return SessionRevocationReason.USER_LOGOUT;

      case SessionRevocationReason.PASSWORD_CHANGED:
        return SessionRevocationReason.PASSWORD_CHANGED;

      case SessionRevocationReason.PASSWORD_RESET:
        return SessionRevocationReason.PASSWORD_RESET;

      case SessionRevocationReason.ACCOUNT_LOCKED:
        return SessionRevocationReason.ACCOUNT_LOCKED;

      case SessionRevocationReason.ACCOUNT_DISABLED:
        return SessionRevocationReason.ACCOUNT_DISABLED;

      case SessionRevocationReason.DEVICE_REVOKED:
        return SessionRevocationReason.DEVICE_REVOKED;

      case SessionRevocationReason.TOKEN_REUSE:
        return SessionRevocationReason.TOKEN_REUSE;

      case SessionRevocationReason.SESSION_EXPIRED:
        return SessionRevocationReason.SESSION_EXPIRED;

      case SessionRevocationReason.SYSTEM:
        return SessionRevocationReason.SYSTEM;

      default:
        throw new BadRequestException(
          `Invalid Session revocation reason: ${value}`,
        );
    }
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default SessionsController;
