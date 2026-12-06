export interface AdminRole {
  publicId: string;
  code: string;
  name: string;
  description?: string;
  displayOrder: number;
  isSystem: boolean;
  isActive: boolean;
  canBeAssigned: boolean;
  createdAt: string;
  updatedAt: string;
}