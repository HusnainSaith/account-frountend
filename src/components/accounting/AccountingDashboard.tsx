'use client';

import { useState } from 'react';
import AccountsList from './AccountsList';
import CreateAccountForm from './CreateAccountForm';
import JournalEntriesList from './JournalEntriesList';
import CreateJournalEntryForm from './CreateJournalEntryForm';
import TrialBalance from './TrialBalance';

type ActiveTab = 'accounts' | 'journal' | 'trial-balance';

export default function AccountingDashboard() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('accounts');
  const [showCreateAccount, setShowCreateAccount] = useState(false);
  const [showCreateJournal, setShowCreateJournal] = useState(false);

  const tabs = [
    { id: 'accounts' as const, name: 'Chart of Accounts', count: null },
    { id: 'journal' as const, name: 'Journal Entries', count: null },
    { id: 'trial-balance' as const, name: 'Trial Balance', count: null },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between mb-8">
          <div className="flex-1 min-w-0">
            <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
              Accounting Management
            </h2>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'accounts' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-900">Accounts</h3>
                <button
                  onClick={() => setShowCreateAccount(!showCreateAccount)}
                  className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
                >
                  {showCreateAccount ? 'Cancel' : 'Add Account'}
                </button>
              </div>
              <AccountsList />
            </div>
            {showCreateAccount && (
              <div className="lg:col-span-1">
                <CreateAccountForm />
              </div>
            )}
          </div>
        )}

        {activeTab === 'journal' && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium text-gray-900">Journal Entries</h3>
              <button
                onClick={() => setShowCreateJournal(!showCreateJournal)}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
              >
                {showCreateJournal ? 'Cancel' : 'Create Entry'}
              </button>
            </div>
            
            {showCreateJournal && (
              <div className="mb-8">
                <CreateJournalEntryForm />
              </div>
            )}
            
            <JournalEntriesList />
          </div>
        )}

        {activeTab === 'trial-balance' && (
          <div>
            <TrialBalance />
          </div>
        )}
      </div>
    </div>
  );
}