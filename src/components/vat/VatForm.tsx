'use client';

import { useState } from 'react';
import { useCreateVatSettingMutation, useUpdateVatSettingMutation } from '../../redux/api/vatApi';
import { CreateVatSettingRequest, UpdateVatSettingRequest, VatSetting, Country } from '../../types/vat.types';

interface VatFormProps {
  vatSetting?: VatSetting;
  onClose: () => void;
}

export default function VatForm({ vatSetting, onClose }: VatFormProps) {
  const [createVatSetting] = useCreateVatSettingMutation();
  const [updateVatSetting] = useUpdateVatSettingMutation();
  
  const [formData, setFormData] = useState({
    country: vatSetting?.country || Country.UAE,
    vatRate: vatSetting?.vatRate || 0,
    isDefault: vatSetting?.isDefault || false,
    description: vatSetting?.description || '',
    descriptionAr: vatSetting?.descriptionAr || '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (vatSetting) {
        await updateVatSetting({ id: vatSetting.id, data: formData as UpdateVatSettingRequest });
      } else {
        await createVatSetting(formData as CreateVatSettingRequest);
      }
      onClose();
    } catch (error) {
      console.error('Error saving VAT setting:', error);
    }
  };

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">
              {vatSetting ? 'Edit VAT Setting' : 'Create VAT Setting'}
            </h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Country *</label>
                <select
                  value={formData.country}
                  onChange={(e) => handleChange('country', e.target.value as Country)}
                  className="w-full border rounded px-3 py-2"
                  required
                >
                  <option value={Country.UAE}>UAE</option>
                  <option value={Country.KSA}>Saudi Arabia</option>
                  <option value={Country.QATAR}>Qatar</option>
                  <option value={Country.KUWAIT}>Kuwait</option>
                  <option value={Country.BAHRAIN}>Bahrain</option>
                  <option value={Country.OMAN}>Oman</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">VAT Rate (%) *</label>
                <input
                  type="number"
                  value={formData.vatRate}
                  onChange={(e) => handleChange('vatRate', parseFloat(e.target.value) || 0)}
                  className="w-full border rounded px-3 py-2"
                  min="0"
                  max="100"
                  step="0.01"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  className="w-full border rounded px-3 py-2"
                  placeholder="Standard VAT rate"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Description (Arabic)</label>
                <input
                  type="text"
                  value={formData.descriptionAr}
                  onChange={(e) => handleChange('descriptionAr', e.target.value)}
                  className="w-full border rounded px-3 py-2"
                  dir="rtl"
                  placeholder="معدل ضريبة القيمة المضافة القياسي"
                />
              </div>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="isDefault"
                checked={formData.isDefault}
                onChange={(e) => handleChange('isDefault', e.target.checked)}
                className="mr-2"
              />
              <label htmlFor="isDefault" className="text-sm font-medium">
                Set as default VAT rate
              </label>
            </div>

            <div className="flex justify-end space-x-3 pt-6 border-t">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border rounded text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                {vatSetting ? 'Update' : 'Create'} VAT Setting
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}