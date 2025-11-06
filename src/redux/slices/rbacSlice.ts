import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Role, Permission } from '@/types/rbac.types';

interface RbacState {
  roles: Role[];
  permissions: Permission[];
  selectedRole: Role | null;
  loading: boolean;
  error: string | null;
}

const initialState: RbacState = {
  roles: [],
  permissions: [],
  selectedRole: null,
  loading: false,
  error: null,
};

const rbacSlice = createSlice({
  name: 'rbac',
  initialState,
  reducers: {
    setRoles: (state, action: PayloadAction<Role[]>) => {
      state.roles = action.payload;
    },
    setPermissions: (state, action: PayloadAction<Permission[]>) => {
      state.permissions = action.payload;
    },
    addRole: (state, action: PayloadAction<Role>) => {
      state.roles.push(action.payload);
    },
    updateRole: (state, action: PayloadAction<Role>) => {
      const index = state.roles.findIndex(role => role.id === action.payload.id);
      if (index !== -1) {
        state.roles[index] = action.payload;
      }
    },
    setSelectedRole: (state, action: PayloadAction<Role | null>) => {
      state.selectedRole = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { 
  setRoles, 
  setPermissions, 
  addRole, 
  updateRole, 
  setSelectedRole, 
  setLoading, 
  setError, 
  clearError 
} = rbacSlice.actions;
export default rbacSlice.reducer;