'use client';

import { useState } from 'react';
import CompanyForm from '../../components/company/CompanyForm';
import SettingsForm from '../../components/company/SettingsForm';
import LogoUpload from '../../components/company/LogoUpload';

export default function CompanyPage() {
  const [activeTab, setActiveTab] = useState<'profile' | 'settings' | 'logo'>('profile');

  const tabs = [
    { id: 'profile', label: 'Company Profile', component: CompanyForm },
    { id: 'settings', label: 'Settings', component: SettingsForm },
    { id: 'logo', label: 'Logo', component: LogoUpload },
  ];

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || CompanyForm;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Company Management</h1>
          
          {/* Tab Navigation */}
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <ActiveComponent />
      </div>
    </div>
  );
}