'use client';

import { useState } from 'react';
import { Role } from '@/types/rbac.types';
import CreateRoleForm from './CreateRoleForm';
import AssignPermissionsForm from './AssignPermissionsForm';
import RolesList from './RolesList';
import PermissionsList from './PermissionsList';

export default function RbacDashboard() {
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [activeTab, setActiveTab] = useState<'roles' | 'permissions' | 'assign'>('roles');

  const handleRoleCreated = () => {
    setActiveTab('roles');
  };

  const handlePermissionsAssigned = () => {
    setSelectedRole(null);
  };

  const tabs = [
    { id: 'roles', name: 'Manage Roles', count: null },
    { id: 'permissions', name: 'View Permissions', count: null },
    { id: 'assign', name: 'Assign Permissions', count: null, disabled: !selectedRole },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Role-Based Access Control</h1>
        <p className="mt-2 text-gray-600">
          Manage roles and permissions. Only owners can create roles and assign permissions.
        </p>
      </div>

      <div className="border-b border-gray-200 mb-8">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => !tab.disabled && setActiveTab(tab.id as any)}
              disabled={tab.disabled}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-indigo-500 text-indigo-600'
                  : tab.disabled
                  ? 'border-transparent text-gray-400 cursor-not-allowed'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.name}
              {tab.disabled && ' (Select a role first)'}
            </button>
          ))}
        </nav>
      </div>

      <div className="space-y-8">
        {activeTab === 'roles' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <CreateRoleForm onSuccess={handleRoleCreated} />
            </div>
            <div>
              <RolesList 
                onSelectRole={setSelectedRole} 
                selectedRoleId={selectedRole?.id}
              />
              {selectedRole && (
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    Selected: <strong>{selectedRole.name}</strong>
                  </p>
                  <p className="text-xs text-blue-600 mt-1">
                    Switch to "Assign Permissions" tab to manage this role's permissions.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'permissions' && (
          <div>
            <PermissionsList />
          </div>
        )}

        {activeTab === 'assign' && selectedRole && (
          <div>
            <AssignPermissionsForm 
              role={selectedRole} 
              onSuccess={handlePermissionsAssigned}
            />
          </div>
        )}
      </div>
    </div>
  );
}