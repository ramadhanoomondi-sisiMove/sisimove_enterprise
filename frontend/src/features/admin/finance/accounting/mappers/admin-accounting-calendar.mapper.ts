import type {
  AdminAccountingCalendar,
} from '../models/admin-accounting-calendar.model';

/**
 * Maps a supplied platform calendar configuration.
 *
 * Integration boundary:
 * A calendar read endpoint or another approved configuration
 * source must supply this data before the frontend uses it.
 *
 * This mapper does not:
 * - Provision calendars.
 * - Generate accounting periods.
 * - Change calendar configuration.
 * - Assume a calendar controller exists.
 */
export class AdminAccountingCalendarMapper {
  /**
   * Maps a platform calendar configuration into the frontend model.
   */
  public static fromConfiguration(
    configuration: AdminAccountingCalendar,
  ): AdminAccountingCalendar {
    return {
      code: configuration.code,
      name: configuration.name,
      timezone: configuration.timezone,
      fiscalYearStartMonth: configuration.fiscalYearStartMonth,
      frequency: configuration.frequency,
      status: configuration.status,
    };
  }
}

export default AdminAccountingCalendarMapper;