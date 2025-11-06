'use client';

import { useState } from 'react';
import React from 'react';
import { useGetCurrentCompanyQuery, useUpdateCurrentCompanyMutation } from '../../redux/api/companyApi';
import { UpdateCompanyRequest } from '../../types/company.types';

export default function CompanyForm() {
  const { data: company, isLoading } = useGetCurrentCompanyQuery();
  const [updateCompany, { isLoading: isUpdating }] = useUpdateCurrentCompanyMutation();

  const [formData, setFormData] = useState<UpdateCompanyRequest>({
    name: '',
    nameEn: '',
    nameAr: '',
    taxRegistrationNumber: '',
    address: '',
    addressEn: '',
    addressAr: '',
    phone: '',
    email: '',
    website: '',
  });

  // Update form data when company data loads
  React.useEffect(() => {
    if (company) {
      setFormData({
        name: company.name || '',
        nameEn: company.nameEn || '',
        nameAr: company.nameAr || '',
        taxRegistrationNumber: company.taxRegistrationNumber || '',
        address: company.address || '',
        addressEn: company.addressEn || '',
        addressAr: company.addressAr || '',
        phone: company.phone || '',
        email: company.email || '',
        website: company.website || '',
      });
    }
  }, [company]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateCompany(formData);
      alert('Company updated successfully');
    } catch (error) {
      console.error('Error updating company:', error);
    }
  };

  const handleChange = (field: keyof UpdateCompanyRequest, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold mb-6">Company Information</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Company Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className="w-full border rounded px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Company Name (English)</label>
            <input
              type="text"
              value={formData.nameEn}
              onChange={(e) => handleChange('nameEn', e.target.value)}
              className="w-full border rounded px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Company Name (Arabic)</label>
            <input
              type="text"
              value={formData.nameAr}
              onChange={(e) => handleChange('nameAr', e.target.value)}
              className="w-full border rounded px-3 py-2"
              dir="rtl"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Tax Registration Number</label>
          <input
            type="text"
            value={formData.taxRegistrationNumber}
            onChange={(e) => handleChange('taxRegistrationNumber', e.target.value)}
            className="w-full border rounded px-3 py-2"
            placeholder="123456789012345"
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Address</label>
            <textarea
              value={formData.address}
              onChange={(e) => handleChange('address', e.target.value)}
              className="w-full border rounded px-3 py-2"
              rows={3}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Address (English)</label>
            <textarea
              value={formData.addressEn}
              onChange={(e) => handleChange('addressEn', e.target.value)}
              className="w-full border rounded px-3 py-2"
              rows={3}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Address (Arabic)</label>
            <textarea
              value={formData.addressAr}
              onChange={(e) => handleChange('addressAr', e.target.value)}
              className="w-full border rounded px-3 py-2"
              rows={3}
              dir="rtl"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Phone Number</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              className="w-full border rounded px-3 py-2"
              placeholder="+971501234567"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email Address</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className="w-full border rounded px-3 py-2"
              placeholder="info@company.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Website URL</label>
            <input
              type="url"
              value={formData.website}
              onChange={(e) => handleChange('website', e.target.value)}
              className="w-full border rounded px-3 py-2"
              placeholder="https://www.company.com"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isUpdating}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded font-medium disabled:opacity-50"
          >
            {isUpdating ? 'Updating...' : 'Update Company'}
          </button>
        </div>
      </form>
    </div>
  );
}