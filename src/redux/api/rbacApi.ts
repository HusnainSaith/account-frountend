import { baseApi } from './baseApi';
import { 
  Role, 
  Permission, 
  CreateRoleDto, 
  CreateRoleResponse, 
  AssignPermissionsDto, 
  AssignPermissionsResponse 
} from '@/types/rbac.types';

export const rbacApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getRoles: builder.query<Role[], void>({
      query: () => '/api/rbac/roles',
      providesTags: ['Role'],
    }),
    getPermissions: builder.query<Permission[], void>({
      query: () => '/api/rbac/permissions',
      providesTags: ['Permission'],
    }),
    createRole: builder.mutation<CreateRoleResponse, CreateRoleDto>({
      query: (data) => ({
        url: '/api/rbac/roles',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Role'],
    }),
    assignPermissions: builder.mutation<AssignPermissionsResponse, { roleId: string; permissionIds: string[] }>({
      query: ({ roleId, permissionIds }) => ({
        url: `/api/rbac/roles/${roleId}/permissions`,
        method: 'PATCH',
        body: { permissionIds },
      }),
      invalidatesTags: ['Role'],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetRolesQuery,
  useGetPermissionsQuery,
  useCreateRoleMutation,
  useAssignPermissionsMutation,
} = rbacApi;