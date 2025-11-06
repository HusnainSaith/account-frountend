'use client';

import { useGetRolesQuery } from '@/redux/api/rbacApi';
import { Role } from '@/types/rbac.types';

interface RolesListProps {
  onSelectRole?: (role: Role) => void;
  selectedRoleId?: string;
}

export default function RolesList({ onSelectRole, selectedRoleId }: RolesListProps) {
  const { data: roles = [], isLoading, error } = useGetRolesQuery();

  if (isLoading) {
    return (
      <div className="bg-white shadow rounded-lg p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-16 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white shadow rounded-lg p-6">
        <div className="text-red-600">Failed to load roles</div>
      </div>
    );
  }

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Roles</h3>
        
        {roles.length === 0 ? (
          <p className="text-gray-500">No roles found</p>
        ) : (
          <div className="space-y-3">
            {roles.map((role) => (
              <div
                key={role.id}
                onClick={() => onSelectRole?.(role)}
                className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                  selectedRoleId === role.id
                    ? 'border-indigo-500 bg-indigo-50'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">{role.name}</h4>
                    {role.description && (
                      <p className="text-sm text-gray-500 mt-1">{role.description}</p>
                    )}
                    <p className="text-xs text-gray-400 mt-2">
                      Created: {new Date(role.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-xs text-gray-500">
                    {role.rolePermissions?.length || 0} permissions
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}