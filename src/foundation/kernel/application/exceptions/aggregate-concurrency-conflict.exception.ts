
// src/foundation/kernel/application/exceptions/aggregate-concurrency-conflict.exception.ts
// -----------------------------------------------------------------------------
// Aggregate Concurrency Conflict Exception
// -----------------------------------------------------------------------------
//
// Represents an optimistic concurrency conflict when an aggregate is modified
// by another operation before the current operation can persist its changes.
//
// Responsibilities:
//
// - identify the aggregate involved in the conflict;
// - expose a stable application-level error code;
// - provide a safe, descriptive error message;
// - remain independent of ORM and infrastructure implementations.
//
// Architectural boundary:
//
// Application / Kernel
// └── AggregateConcurrencyConflictException
//
// Infrastructure
// └── Detects and throws this exception
//
// HTTP Infrastructure
// └── Translates this exception into HTTP 409 Conflict
//
// IMPORTANT:
//
// This exception must not depend on Prisma, NestJS, HTTP, or database-specific
// error types.
// -----------------------------------------------------------------------------

export class AggregateConcurrencyConflictException extends Error {
  public readonly code = 'APPLICATION.AGGREGATE.CONCURRENCY_CONFLICT';

  public constructor(
    public readonly aggregateId: string,
    public readonly aggregateType: string,
  ) {
    super(
      `${aggregateType} aggregate ${aggregateId} was modified by another operation. Reload it before retrying.`,
    );

    this.name = AggregateConcurrencyConflictException.name;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default AggregateConcurrencyConflictException;
