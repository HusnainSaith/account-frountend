'use client';

import { useState } from 'react';
import { useGetVatSettingsQuery, useDeleteVatSettingMutation, useSetDefaultVatSettingMutation } from '../../redux/api/vatApi';
import { VatSetting, Country } from '../../types/vat.types';

interface VatListProps {
  onEdit: (vatSetting: VatSetting) => void;
}

export default function VatList({ onEdit }: VatListProps) {
  const { data: vatSettings, isLoading } = useGetVatSettingsQuery();
  const [deleteVatSetting] = useDeleteVatSettingMutation();
  const [setDefaultVatSetting] = useSetDefaultVatSettingMutation();
  const [countryFilter, setCountryFilter] = useState<Country | 'all'>('all');

  const handleDelete = async (id: string) => {
    if (confirm('Delete this VAT setting?')) {
      await deleteVatSetting(id);
    }
  };

  const handleSetDefault = async (id: string) => {
    if (confirm('Set this as the default VAT rate?')) {
      await setDefaultVatSetting(id);
    }
  };

  const filteredVatSettings = vatSettings?.filter(setting => {
    const countryMatch = countryFilter === 'all' || setting.country === countryFilter;
    return countryMatch;
  }) || [];

  const countries = [...new Set(vatSettings?.map(setting => setting.country))] || [];

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex space-x-4">
        <select 
          value={countryFilter} 
          onChange={(e) => setCountryFilter(e.target.value as Country | 'all')}
          className="border rounded px-3 py-2"
        >
          <option value="all">All Countries</option>
          {countries.map((country) => (
            <option key={country} value={country}>{country}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Country</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">VAT Rate</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Default</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredVatSettings.map((setting) => (
              <tr key={setting.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">
                    {setting.country}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {setting.vatRate}%
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    {setting.description && (
                      <div className="text-sm text-gray-900">{setting.description}</div>
                    )}
                    {setting.descriptionAr && (
                      <div className="text-sm text-gray-500" dir="rtl">{setting.descriptionAr}</div>
                    )}
                    {!setting.description && !setting.descriptionAr && (
                      <span className="text-sm text-gray-400">No description</span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {setting.isDefault ? (
                    <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                      Default
                    </span>
                  ) : (
                    <span className="text-gray-400 text-sm">-</span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => onEdit(setting)}
                      className="text-blue-600 hover:text-blue-900"
                    >
                      Edit
                    </button>
                    {!setting.isDefault && (
                      <button 
                        onClick={() => handleSetDefault(setting.id)}
                        className="text-green-600 hover:text-green-900"
                      >
                        Set Default
                      </button>
                    )}
                    <button 
                      onClick={() => handleDelete(setting.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredVatSettings.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No VAT settings found matching the selected filters.
        </div>
      )}
    </div>
  );
}