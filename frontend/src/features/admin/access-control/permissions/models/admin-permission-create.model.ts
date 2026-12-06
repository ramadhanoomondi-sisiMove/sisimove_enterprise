export interface AdminPermissionCreateRequest {
  name: string;
  code: string;
  resource: string;
  action: string;
  description?: string;
  isSystem: boolean;
  isActive: boolean;
  correlationId: string;
  causationId?: string;
}

export interface AdminPermissionActivateRequest {
  activatedAt?: string;
  correlationId: string;
  causationId?: string;
}

export interface AdminPermissionDeactivateRequest {
  deactivatedAt?: string;
  correlationId: string;
  causationId?: string;
}