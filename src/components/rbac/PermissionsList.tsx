'use client';

import { useGetPermissionsQuery } from '@/redux/api/rbacApi';
import { Permission } from '@/types/rbac.types';

export default function PermissionsList() {
  const { data: permissions = [], isLoading, error } = useGetPermissionsQuery();

  if (isLoading) {
    return (
      <div className="bg-white shadow rounded-lg p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-12 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white shadow rounded-lg p-6">
        <div className="text-red-600">Failed to load permissions</div>
      </div>
    );
  }

  const groupedPermissions = permissions.reduce((acc, permission) => {
    if (!acc[permission.resource]) {
      acc[permission.resource] = [];
    }
    acc[permission.resource].push(permission);
    return acc;
  }, {} as Record<string, Permission[]>);

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Available Permissions</h3>
        
        {permissions.length === 0 ? (
          <p className="text-gray-500">No permissions found</p>
        ) : (
          <div className="space-y-6">
            {Object.entries(groupedPermissions).map(([resource, resourcePermissions]) => (
              <div key={resource} className="border rounded-lg p-4">
                <h4 className="text-md font-medium text-gray-900 mb-3 capitalize">
                  {resource}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {resourcePermissions.map((permission) => (
                    <div key={permission.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium text-gray-900">
                            {permission.name}
                          </span>
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                            {permission.action}
                          </span>
                        </div>
                        {permission.description && (
                          <p className="text-xs text-gray-500 mt-1">{permission.description}</p>
                        )}
                        <p className="text-xs text-gray-400 mt-1">Slug: {permission.slug}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}