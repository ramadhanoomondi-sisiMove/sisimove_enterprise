
export interface AdminPermission {
  publicId: string;

  code: string;
  name: string;
  resource: string;
  action: string;
  description?: string;

  isSystem: boolean;
  isActive: boolean;
  canBeAssigned: boolean;

  createdAt: string;
  updatedAt: string;
}
