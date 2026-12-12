
// -----------------------------------------------------------------------------
// sisiMove — Admin Support Date Mapper
// -----------------------------------------------------------------------------

import type {
  AdminSupportApiDate,
} from '../types/admin-support-response.types';

// =============================================================================
// Mapper
// =============================================================================

export class AdminSupportDateMapper {
  /**
   * Converts an API date into a valid Date instance.
   */
  public static toDate(
    value: AdminSupportApiDate,
    field: string,
  ): Date {
    const date = value instanceof Date
      ? new Date(value.getTime())
      : new Date(value);

    if (Number.isNaN(date.getTime())) {
      throw new Error(
        `Invalid date received for Support field "${field}".`,
      );
    }

    return date;
  }

  /**
   * Converts an optional API date into a Date instance.
   */
  public static toOptionalDate(
    value: AdminSupportApiDate | null | undefined,
    field: string,
  ): Date | undefined {
    if (value === undefined || value === null) {
      return undefined;
    }

    return this.toDate(value, field);
  }
}

export default AdminSupportDateMapper;
