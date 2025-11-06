'use client';

import { useState } from 'react';
import { useCreateJournalEntryMutation, useGetAccountsQuery } from '@/redux/api/accounting.api';
import { useGetUsersQuery } from '@/redux/api/users.api';

interface JournalLine {
  accountId: string;
  userId?: string;
  debitAmount: number;
  creditAmount: number;
  descriptionEn: string;
}

export default function CreateJournalEntryForm() {
  const [formData, setFormData] = useState({
    entryDate: new Date().toISOString().split('T')[0],
    entryType: 'manual' as const,
    descriptionEn: '',
  });
  const [lines, setLines] = useState<JournalLine[]>([
    { accountId: '', debitAmount: 0, creditAmount: 0, descriptionEn: '' },
    { accountId: '', debitAmount: 0, creditAmount: 0, descriptionEn: '' },
  ]);

  const { data: accounts } = useGetAccountsQuery();
  const { data: users } = useGetUsersQuery();
  const [createJournalEntry, { isLoading, error }] = useCreateJournalEntryMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createJournalEntry({
        ...formData,
        lines: lines.filter(line => line.accountId && (line.debitAmount > 0 || line.creditAmount > 0)),
      }).unwrap();
      
      setFormData({
        entryDate: new Date().toISOString().split('T')[0],
        entryType: 'manual',
        descriptionEn: '',
      });
      setLines([
        { accountId: '', debitAmount: 0, creditAmount: 0, descriptionEn: '' },
        { accountId: '', debitAmount: 0, creditAmount: 0, descriptionEn: '' },
      ]);
    } catch (err) {
      console.error('Create journal entry failed:', err);
    }
  };

  const addLine = () => {
    setLines([...lines, { accountId: '', debitAmount: 0, creditAmount: 0, descriptionEn: '' }]);
  };

  const removeLine = (index: number) => {
    if (lines.length > 2) {
      setLines(lines.filter((_, i) => i !== index));
    }
  };

  const updateLine = (index: number, field: keyof JournalLine, value: string | number) => {
    const updatedLines = [...lines];
    updatedLines[index] = { ...updatedLines[index], [field]: value };
    setLines(updatedLines);
  };

  const totalDebit = lines.reduce((sum, line) => sum + (line.debitAmount || 0), 0);
  const totalCredit = lines.reduce((sum, line) => sum + (line.creditAmount || 0), 0);

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">Create Journal Entry</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Entry Date</label>
            <input
              type="date"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              value={formData.entryDate}
              onChange={(e) => setFormData({ ...formData, entryDate: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Entry Type</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              value={formData.entryType}
              onChange={(e) => setFormData({ ...formData, entryType: e.target.value as 'manual' })}
            >
              <option value="manual">Manual</option>
              <option value="system_generated">System Generated</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <input
            type="text"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Journal entry description"
            value={formData.descriptionEn}
            onChange={(e) => setFormData({ ...formData, descriptionEn: e.target.value })}
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-900">Journal Lines</h3>
            <button
              type="button"
              onClick={addLine}
              className="px-3 py-1 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
            >
              Add Line
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Account</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Debit</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Credit</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                </tr>
              </thead>
              <tbody>
                {lines.map((line, index) => (
                  <tr key={index} className="border-t">
                    <td className="px-4 py-2">
                      <select
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                        value={line.userId ? `${line.accountId}|${line.userId}` : line.accountId}
                        onChange={(e) => {
                          const value = e.target.value;
                          if (value.includes('|')) {
                            const [accountId, userId] = value.split('|');
                            updateLine(index, 'accountId', accountId);
                            updateLine(index, 'userId', userId);
                          } else {
                            updateLine(index, 'accountId', value);
                            updateLine(index, 'userId', '');
                          }
                        }}
                      >
                        <option value="">Select Account</option>
                        {accounts?.map((account) => (
                          <optgroup key={`account-${account.id}`} label={`${account.accountCode} - ${account.accountNameEn}`}>
                            <option value={account.id}>
                              {account.accountCode} - {account.accountNameEn} (No User)
                            </option>
                            {users?.map((user) => (
                              <option key={`${account.id}-${user.id}`} value={`${account.id}|${user.id}`}>
                                {account.accountCode} - {account.accountNameEn} → {user.firstName} {user.lastName}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-2">
                      <input
                        type="text"
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                        placeholder="Line description"
                        value={line.descriptionEn}
                        onChange={(e) => updateLine(index, 'descriptionEn', e.target.value)}
                      />
                    </td>
                    <td className="px-4 py-2">
                      <input
                        type="number"
                        step="0.01"
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                        value={line.debitAmount || ''}
                        onChange={(e) => updateLine(index, 'debitAmount', parseFloat(e.target.value) || 0)}
                      />
                    </td>
                    <td className="px-4 py-2">
                      <input
                        type="number"
                        step="0.01"
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                        value={line.creditAmount || ''}
                        onChange={(e) => updateLine(index, 'creditAmount', parseFloat(e.target.value) || 0)}
                      />
                    </td>
                    <td className="px-4 py-2">
                      <button
                        type="button"
                        onClick={() => removeLine(index)}
                        disabled={lines.length <= 2}
                        className="text-red-600 hover:text-red-800 disabled:text-gray-400 text-sm"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-gray-50">
                <tr>
                  <td colSpan={2} className="px-4 py-2 font-medium">Totals:</td>
                  <td className="px-4 py-2 font-medium">${totalDebit.toFixed(2)}</td>
                  <td className="px-4 py-2 font-medium">${totalCredit.toFixed(2)}</td>
                  <td className="px-4 py-2"></td>
                </tr>
              </tfoot>
            </table>
          </div>

          {totalDebit !== totalCredit && (
            <div className="mt-2 text-red-600 text-sm">
              Warning: Debits (${totalDebit.toFixed(2)}) do not equal Credits (${totalCredit.toFixed(2)})
            </div>
          )}
        </div>

        {error && (
          <div className="text-red-600 text-sm">
            {(error as any)?.data?.message || 'Failed to create journal entry'}
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading || totalDebit !== totalCredit}
          className="w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
        >
          {isLoading ? 'Creating...' : 'Create Journal Entry'}
        </button>
      </form>
    </div>
  );
}