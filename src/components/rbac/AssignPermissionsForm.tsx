'use client';

import { useState, useEffect } from 'react';
import { useAssignPermissionsMutation, useGetPermissionsQuery } from '@/redux/api/rbacApi';
import { Role, Permission } from '@/types/rbac.types';

interface AssignPermissionsFormProps {
  role: Role;
  onSuccess?: () => void;
}

export default function AssignPermissionsForm({ role, onSuccess }: AssignPermissionsFormProps) {
  const [assignPermissions, { isLoading }] = useAssignPermissionsMutation();
  const { data: permissions = [] } = useGetPermissionsQuery();
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);
  const [message, setMessage] = useState<string>('');

  useEffect(() => {
    const existingPermissionIds = role.rolePermissions?.map(rp => rp.permissionId) || [];
    setSelectedPermissions(existingPermissionIds);
  }, [role]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const result = await assignPermissions({
        roleId: role.id,
        permissionIds: selectedPermissions,
      }).unwrap();
      setMessage(result.message || 'Permissions assigned successfully');
      onSuccess?.();
    } catch (error: any) {
      setMessage(error?.data?.message || 'Failed to assign permissions');
    }
  };

  const handlePermissionChange = (permissionId: string, checked: boolean) => {
    if (checked) {
      setSelectedPermissions([...selectedPermissions, permissionId]);
    } else {
      setSelectedPermissions(selectedPermissions.filter(id => id !== permissionId));
    }
  };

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
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Assign Permissions to "{role.name}"
        </h3>
        
        {message && (
          <div className={`mb-4 p-4 rounded-md ${
            message.includes('success') || message.includes('assigned') 
              ? 'bg-green-50 text-green-700' 
              : 'bg-red-50 text-red-700'
          }`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {Object.entries(groupedPermissions).map(([resource, resourcePermissions]) => (
            <div key={resource} className="border rounded-lg p-4">
              <h4 className="text-md font-medium text-gray-900 mb-3 capitalize">
                {resource} Permissions
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {resourcePermissions.map((permission) => (
                  <div key={permission.id} className="flex items-center">
                    <input
                      id={permission.id}
                      type="checkbox"
                      checked={selectedPermissions.includes(permission.id)}
                      onChange={(e) => handlePermissionChange(permission.id, e.target.checked)}
                      className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                    />
                    <label htmlFor={permission.id} className="ml-3 block text-sm text-gray-700">
                      <span className="font-medium">{permission.name}</span>
                      {permission.description && (
                        <span className="text-gray-500 block text-xs">{permission.description}</span>
                      )}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => setSelectedPermissions([])}
              className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Clear All
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Assigning...' : 'Assign Permissions'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}