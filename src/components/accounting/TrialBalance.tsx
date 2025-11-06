'use client';

import { useGetTrialBalanceQuery } from '@/redux/api/accounting.api';

export default function TrialBalance() {
  const { data: trialBalance, isLoading, error } = useGetTrialBalanceQuery();

  if (isLoading) return <div className="text-center py-4">Loading trial balance...</div>;
  if (error) return <div className="text-red-600 text-center py-4">Error loading trial balance</div>;

  const totalDebits = trialBalance?.reduce((sum, item) => sum + item.debitBalance, 0) || 0;
  const totalCredits = trialBalance?.reduce((sum, item) => sum + item.creditBalance, 0) || 0;

  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-md">
      <div className="px-4 py-5 sm:px-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900">Trial Balance</h3>
        <p className="mt-1 max-w-2xl text-sm text-gray-500">
          Summary of all account balances as of {new Date().toLocaleDateString()}
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Account Code
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Account Name
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Debit Balance
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Credit Balance
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {trialBalance?.map((item, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {item.accountCode}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {item.accountName}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
                  {item.debitBalance > 0 ? `$${item.debitBalance.toFixed(2)}` : '-'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
                  {item.creditBalance > 0 ? `$${item.creditBalance.toFixed(2)}` : '-'}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-gray-100">
            <tr>
              <td colSpan={2} className="px-6 py-4 text-sm font-bold text-gray-900">
                TOTALS
              </td>
              <td className="px-6 py-4 text-sm font-bold text-gray-900 text-right">
                ${totalDebits.toFixed(2)}
              </td>
              <td className="px-6 py-4 text-sm font-bold text-gray-900 text-right">
                ${totalCredits.toFixed(2)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
      
      {totalDebits !== totalCredits && (
        <div className="px-4 py-3 bg-red-50 border-l-4 border-red-400">
          <div className="flex">
            <div className="ml-3">
              <p className="text-sm text-red-700">
                <strong>Warning:</strong> Trial balance does not balance! 
                Difference: ${Math.abs(totalDebits - totalCredits).toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}