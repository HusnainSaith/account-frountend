'use client';

import { useGetAccountsQuery } from '@/redux/api/accounting.api';

export default function AccountsList() {
  const { data: accounts, isLoading, error } = useGetAccountsQuery();

  if (isLoading) return <div className="text-center py-4">Loading accounts...</div>;
  if (error) return <div className="text-red-600 text-center py-4">Error loading accounts</div>;

  const getAccountTypeColor = (type: string) => {
    const colors = {
      asset: 'bg-green-100 text-green-800',
      liability: 'bg-red-100 text-red-800',
      equity: 'bg-blue-100 text-blue-800',
      revenue: 'bg-purple-100 text-purple-800',
      expense: 'bg-orange-100 text-orange-800',
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-md">
      <div className="px-4 py-5 sm:px-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900">Chart of Accounts</h3>
      </div>
      <ul className="divide-y divide-gray-200">
        {accounts?.map((account) => (
          <li key={account.id} className="px-4 py-4 sm:px-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    {account.accountCode}
                  </span>
                </div>
                <div className="ml-4">
                  <div className="text-sm font-medium text-gray-900">
                    {account.accountNameEn}
                  </div>
                  {account.accountNameAr && (
                    <div className="text-sm text-gray-500">{account.accountNameAr}</div>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getAccountTypeColor(account.accountType)}`}>
                  {account.accountType}
                </span>
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                  account.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {account.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}