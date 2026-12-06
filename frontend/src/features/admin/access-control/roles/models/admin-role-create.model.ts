/**
 * Request body for POST /roles.
 *
 * The backend generates the role public ID and correlation ID.
 * Lifecycle timestamps are also managed by the backend.
 */
export interface AdminRoleCreateRequest {
  code: string;
  name: string;
  displayOrder: number;
  isSystem: boolean;
  description?: string;
}