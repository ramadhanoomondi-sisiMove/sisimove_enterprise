import { ValueObject } from '../../../../foundation/kernel/domain/value-object';

import {
  AuditEventCategory,
  type AuditEventCategoryValue,
} from './audit-event-category.vo';

import {
  AuditEventSource,
  type AuditEventSourceValue,
} from './audit-event-source.vo';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

export interface AuditEventFilterProps {
  category?: AuditEventCategoryValue;
  source?: AuditEventSourceValue;

  actorPublicId?: string;

  eventName?: string;
  aggregateId?: string;
  aggregateType?: string;
  correlationId?: string;
  causationId?: string;

  fromDate?: Date;
  toDate?: Date;

  searchTerm?: string;

  page: number;
  pageSize: number;
}

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 25;
const MAX_PAGE_SIZE = 100;

const MAX_FILTER_STRING_LENGTH = 200;
const MAX_SEARCH_TERM_LENGTH = 200;

// -----------------------------------------------------------------------------
// Value Object
// -----------------------------------------------------------------------------

/**
 * Defines the supported filters for querying Audit Log events.
 *
 * Responsibilities:
 * - Normalize and validate audit event filters.
 * - Support category and source filtering.
 * - Support actor and event identification.
 * - Support aggregate, correlation and causation filtering.
 * - Support date-range filtering.
 * - Support general search.
 * - Provide pagination values.
 *
 * This value object contains query criteria only.
 * It does not perform persistence operations.
 */
export class AuditEventFilter extends ValueObject<AuditEventFilterProps> {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  private constructor(props: AuditEventFilterProps) {
    super(AuditEventFilter.copyProps(props));
  }

  // ---------------------------------------------------------------------------
  // Factory
  // ---------------------------------------------------------------------------

  public static create(
    props: Partial<AuditEventFilterProps> = {},
  ): AuditEventFilter {
    const actorPublicId = AuditEventFilter.normalizeOptionalString(
      props.actorPublicId,
      'Actor public ID',
    );

    const eventName = AuditEventFilter.normalizeOptionalString(
      props.eventName,
      'Event name',
    );

    const aggregateId = AuditEventFilter.normalizeOptionalString(
      props.aggregateId,
      'Aggregate ID',
    );

    const aggregateType = AuditEventFilter.normalizeOptionalString(
      props.aggregateType,
      'Aggregate type',
    );

    const correlationId = AuditEventFilter.normalizeOptionalString(
      props.correlationId,
      'Correlation ID',
    );

    const causationId = AuditEventFilter.normalizeOptionalString(
      props.causationId,
      'Causation ID',
    );

    const searchTerm = AuditEventFilter.normalizeSearchTerm(props.searchTerm);

    const normalized: AuditEventFilterProps = {
      ...(props.category !== undefined ? { category: props.category } : {}),

      ...(props.source !== undefined ? { source: props.source } : {}),

      ...(actorPublicId !== undefined ? { actorPublicId } : {}),

      ...(eventName !== undefined ? { eventName } : {}),

      ...(aggregateId !== undefined ? { aggregateId } : {}),

      ...(aggregateType !== undefined ? { aggregateType } : {}),

      ...(correlationId !== undefined ? { correlationId } : {}),

      ...(causationId !== undefined ? { causationId } : {}),

      ...(props.fromDate !== undefined
        ? { fromDate: new Date(props.fromDate.getTime()) }
        : {}),

      ...(props.toDate !== undefined
        ? { toDate: new Date(props.toDate.getTime()) }
        : {}),

      ...(searchTerm !== undefined ? { searchTerm } : {}),

      page: props.page ?? DEFAULT_PAGE,
      pageSize: props.pageSize ?? DEFAULT_PAGE_SIZE,
    };

    AuditEventFilter.validate(normalized);

    return new AuditEventFilter(normalized);
  }

  // ---------------------------------------------------------------------------
  // Internal Copy
  // ---------------------------------------------------------------------------

  /**
   * Creates a defensive copy without introducing explicitly undefined
   * optional properties.
   */
  private static copyProps(
    props: AuditEventFilterProps,
  ): AuditEventFilterProps {
    return {
      ...(props.category !== undefined ? { category: props.category } : {}),

      ...(props.source !== undefined ? { source: props.source } : {}),

      ...(props.actorPublicId !== undefined
        ? { actorPublicId: props.actorPublicId }
        : {}),

      ...(props.eventName !== undefined ? { eventName: props.eventName } : {}),

      ...(props.aggregateId !== undefined
        ? { aggregateId: props.aggregateId }
        : {}),

      ...(props.aggregateType !== undefined
        ? { aggregateType: props.aggregateType }
        : {}),

      ...(props.correlationId !== undefined
        ? { correlationId: props.correlationId }
        : {}),

      ...(props.causationId !== undefined
        ? { causationId: props.causationId }
        : {}),

      ...(props.fromDate !== undefined
        ? { fromDate: new Date(props.fromDate.getTime()) }
        : {}),

      ...(props.toDate !== undefined
        ? { toDate: new Date(props.toDate.getTime()) }
        : {}),

      ...(props.searchTerm !== undefined
        ? { searchTerm: props.searchTerm }
        : {}),

      page: props.page,
      pageSize: props.pageSize,
    };
  }

  // ---------------------------------------------------------------------------
  // Normalization
  // ---------------------------------------------------------------------------

  private static normalizeOptionalString(
    value: string | undefined,
    fieldName: string,
  ): string | undefined {
    if (value === undefined) {
      return undefined;
    }

    const normalized = value.trim();

    if (!normalized) {
      return undefined;
    }

    if (normalized.length > MAX_FILTER_STRING_LENGTH) {
      throw new Error(
        `${fieldName} cannot exceed ${MAX_FILTER_STRING_LENGTH} characters.`,
      );
    }

    return normalized;
  }

  private static normalizeSearchTerm(
    value: string | undefined,
  ): string | undefined {
    if (value === undefined) {
      return undefined;
    }

    const normalized = value.trim();

    if (!normalized) {
      return undefined;
    }

    if (normalized.length > MAX_SEARCH_TERM_LENGTH) {
      throw new Error(
        `Audit Event search term cannot exceed ${MAX_SEARCH_TERM_LENGTH} characters.`,
      );
    }

    return normalized;
  }

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------

  private static validate(props: AuditEventFilterProps): void {
    // ---------------------------------------------------------------------------
    // Category
    // ---------------------------------------------------------------------------

    if (
      props.category !== undefined &&
      !AuditEventCategory.isValid(props.category)
    ) {
      throw new Error(
        `Invalid Audit Event category filter: ${String(props.category)}`,
      );
    }

    // ---------------------------------------------------------------------------
    // Source
    // ---------------------------------------------------------------------------

    if (props.source !== undefined && !AuditEventSource.isValid(props.source)) {
      throw new Error(
        `Invalid Audit Event source filter: ${String(props.source)}`,
      );
    }

    // ---------------------------------------------------------------------------
    // Pagination
    // ---------------------------------------------------------------------------

    if (!Number.isInteger(props.page) || props.page < 1) {
      throw new Error('Audit Event filter page must be a positive integer.');
    }

    if (
      !Number.isInteger(props.pageSize) ||
      props.pageSize < 1 ||
      props.pageSize > MAX_PAGE_SIZE
    ) {
      throw new Error(
        `Audit Event filter page size must be between 1 and ${MAX_PAGE_SIZE}.`,
      );
    }

    // ---------------------------------------------------------------------------
    // Search Term
    // ---------------------------------------------------------------------------

    if (
      props.searchTerm !== undefined &&
      props.searchTerm.length > MAX_SEARCH_TERM_LENGTH
    ) {
      throw new Error(
        `Audit Event search term cannot exceed ${MAX_SEARCH_TERM_LENGTH} characters.`,
      );
    }

    // ---------------------------------------------------------------------------
    // Date Validation
    // ---------------------------------------------------------------------------

    if (
      props.fromDate !== undefined &&
      Number.isNaN(props.fromDate.getTime())
    ) {
      throw new Error('Audit Event filter fromDate is invalid.');
    }

    if (props.toDate !== undefined && Number.isNaN(props.toDate.getTime())) {
      throw new Error('Audit Event filter toDate is invalid.');
    }

    // ---------------------------------------------------------------------------
    // Date Range
    // ---------------------------------------------------------------------------

    if (
      props.fromDate !== undefined &&
      props.toDate !== undefined &&
      props.fromDate.getTime() > props.toDate.getTime()
    ) {
      throw new Error(
        'Audit Event filter fromDate cannot be later than toDate.',
      );
    }
  }

  // ---------------------------------------------------------------------------
  // Static Accessors
  // ---------------------------------------------------------------------------

  public static get defaultPage(): number {
    return DEFAULT_PAGE;
  }

  public static get defaultPageSize(): number {
    return DEFAULT_PAGE_SIZE;
  }

  public static get maximumPageSize(): number {
    return MAX_PAGE_SIZE;
  }

  // ---------------------------------------------------------------------------
  // Accessors
  // ---------------------------------------------------------------------------

  public get category(): AuditEventCategoryValue | undefined {
    return this.props.category;
  }

  public get source(): AuditEventSourceValue | undefined {
    return this.props.source;
  }

  public get actorPublicId(): string | undefined {
    return this.props.actorPublicId;
  }

  public get eventName(): string | undefined {
    return this.props.eventName;
  }

  public get aggregateId(): string | undefined {
    return this.props.aggregateId;
  }

  public get aggregateType(): string | undefined {
    return this.props.aggregateType;
  }

  public get correlationId(): string | undefined {
    return this.props.correlationId;
  }

  public get causationId(): string | undefined {
    return this.props.causationId;
  }

  public get fromDate(): Date | undefined {
    return this.props.fromDate !== undefined
      ? new Date(this.props.fromDate.getTime())
      : undefined;
  }

  public get toDate(): Date | undefined {
    return this.props.toDate !== undefined
      ? new Date(this.props.toDate.getTime())
      : undefined;
  }

  public get searchTerm(): string | undefined {
    return this.props.searchTerm;
  }

  public get page(): number {
    return this.props.page;
  }

  public get pageSize(): number {
    return this.props.pageSize;
  }

  // ---------------------------------------------------------------------------
  // Pagination
  // ---------------------------------------------------------------------------

  public get skip(): number {
    return (this.props.page - 1) * this.props.pageSize;
  }

  public get take(): number {
    return this.props.pageSize;
  }

  // ---------------------------------------------------------------------------
  // Instance Predicates
  // ---------------------------------------------------------------------------

  public hasCategory(): boolean {
    return this.props.category !== undefined;
  }

  public hasSource(): boolean {
    return this.props.source !== undefined;
  }

  public hasActor(): boolean {
    return this.props.actorPublicId !== undefined;
  }

  public hasDateRange(): boolean {
    return this.props.fromDate !== undefined || this.props.toDate !== undefined;
  }

  public hasSearchTerm(): boolean {
    return this.props.searchTerm !== undefined;
  }

  public hasEventName(): boolean {
    return this.props.eventName !== undefined;
  }

  public hasAggregate(): boolean {
    return (
      this.props.aggregateId !== undefined ||
      this.props.aggregateType !== undefined
    );
  }

  public hasCorrelation(): boolean {
    return this.props.correlationId !== undefined;
  }

  public hasCausation(): boolean {
    return this.props.causationId !== undefined;
  }
}
