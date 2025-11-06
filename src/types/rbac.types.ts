export interface Permission {
  id: string;
  name: string;
  slug: string;
  resource: string;
  action: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Role {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  rolePermissions?: RolePermission[];
}

export interface RolePermission {
  id: string;
  roleId: string;
  permissionId: string;
  role: Role;
  permission: Permission;
  createdAt: string;
  updatedAt: string;
}

export interface CreateRoleDto {
  name: string;
  description?: string;
}

export interface CreatePermissionDto {
  name: string;
  slug: string;
  resource: string;
  action: string;
  description?: string;
}

export interface UpdateRoleDto {
  name?: string;
  description?: string;
}

export interface UpdatePermissionDto {
  name?: string;
  slug?: string;
  resource?: string;
  action?: string;
  description?: string;
}

export interface AssignPermissionsDto {
  permissionIds: string[];
}

export interface CreateRoleResponse {
  success: boolean;
  message: string;
  role: Role;
}

export interface CreatePermissionResponse {
  success: boolean;
  message: string;
  permission: Permission;
}

export interface AssignPermissionsResponse {
  success: boolean;
  message: string;
  role: Role;
}