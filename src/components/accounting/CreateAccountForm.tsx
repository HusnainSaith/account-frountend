'use client';

import { useState } from 'react';
import { useCreateAccountMutation } from '@/redux/api/accounting.api';

export default function CreateAccountForm() {
  const [formData, setFormData] = useState({
    accountCode: '',
    accountNameEn: '',
    accountNameAr: '',
    accountType: 'asset' as const,
    accountSubtype: '',
  });
  const [createAccount, { isLoading, error }] = useCreateAccountMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createAccount(formData).unwrap();
      setFormData({
        accountCode: '',
        accountNameEn: '',
        accountNameAr: '',
        accountType: 'asset',
        accountSubtype: '',
      });
    } catch (err) {
      console.error('Create account failed:', err);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">Create New Account</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            name="accountCode"
            type="text"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Account Code (e.g., 1001)"
            value={formData.accountCode}
            onChange={handleChange}
          />
        </div>
        <div>
          <input
            name="accountNameEn"
            type="text"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Account Name (English)"
            value={formData.accountNameEn}
            onChange={handleChange}
          />
        </div>
        <div>
          <input
            name="accountNameAr"
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Account Name (Arabic)"
            value={formData.accountNameAr}
            onChange={handleChange}
          />
        </div>
        <div>
          <select
            name="accountType"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            value={formData.accountType}
            onChange={handleChange}
          >
            <option value="asset">Asset</option>
            <option value="liability">Liability</option>
            <option value="equity">Equity</option>
            <option value="revenue">Revenue</option>
            <option value="expense">Expense</option>
          </select>
        </div>
        <div>
          <input
            name="accountSubtype"
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Account Subtype (Optional)"
            value={formData.accountSubtype}
            onChange={handleChange}
          />
        </div>

        {error && (
          <div className="text-red-600 text-sm">
            {(error as any)?.data?.message || 'Failed to create account'}
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
        >
          {isLoading ? 'Creating...' : 'Create Account'}
        </button>
      </form>
    </div>
  );
}