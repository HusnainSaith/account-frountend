import { createSelector } from "@reduxjs/toolkit";
import { RootState } from "../store";

const selectRbacState = (state: RootState) => state.rbac;

export const selectRoles = createSelector(
  [selectRbacState],
  (rbac) => rbac.roles
);

export const selectPermissions = createSelector(
  [selectRbacState],
  (rbac) => rbac.permissions
);

export const selectSelectedRole = createSelector(
  [selectRbacState],
  (rbac) => rbac.selectedRole
);

export const selectRbacLoading = createSelector(
  [selectRbacState],
  (rbac) => rbac.loading
);

export const selectRbacError = createSelector(
  [selectRbacState],
  (rbac) => rbac.error
);

export const selectRoleById = createSelector(
  [selectRoles, (state: RootState, roleId: string) => roleId],
  (roles, roleId) => roles.find(role => role.id === roleId)
);

export const selectPermissionsByResource = createSelector(
  [selectPermissions, (state: RootState, resource: string) => resource],
  (permissions, resource) => permissions.filter(permission => permission.resource === resource)
);

export const selectRolePermissions = createSelector(
  [selectSelectedRole],
  (role) => role?.rolePermissions?.map(rp => rp.permission) || []
);