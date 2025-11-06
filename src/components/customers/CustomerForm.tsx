'use client';

import { useState } from 'react';
import { useCreateCustomerMutation, useUpdateCustomerMutation } from '../../redux/api/customerApi';
import { CreateCustomerRequest, UpdateCustomerRequest, Customer, CustomerType, Country } from '../../types/customer.types';

interface CustomerFormProps {
  customer?: Customer;
  onClose: () => void;
}

export default function CustomerForm({ customer, onClose }: CustomerFormProps) {
  const [createCustomer] = useCreateCustomerMutation();
  const [updateCustomer] = useUpdateCustomerMutation();
  
  const [formData, setFormData] = useState({
    nameEn: customer?.nameEn || '',
    nameAr: customer?.nameAr || '',
    customerType: customer?.customerType || CustomerType.INDIVIDUAL,
    taxRegistrationNumber: customer?.taxRegistrationNumber || '',
    email: customer?.email || '',
    phone: customer?.phone || '',
    addressEn: customer?.addressEn || '',
    addressAr: customer?.addressAr || '',
    city: customer?.city || '',
    country: customer?.country || Country.UAE,
    isActive: customer?.isActive ?? true,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (customer) {
        await updateCustomer({ id: customer.id, data: formData as UpdateCustomerRequest });
      } else {
        await createCustomer(formData as CreateCustomerRequest);
      }
      onClose();
    } catch (error) {
      console.error('Error saving customer:', error);
    }
  };

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">
              {customer ? 'Edit Customer' : 'Create Customer'}
            </h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name (English) *</label>
                <input
                  type="text"
                  value={formData.nameEn}
                  onChange={(e) => handleChange('nameEn', e.target.value)}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Name (Arabic)</label>
                <input
                  type="text"
                  value={formData.nameAr}
                  onChange={(e) => handleChange('nameAr', e.target.value)}
                  className="w-full border rounded px-3 py-2"
                  dir="rtl"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Customer Type *</label>
                <select
                  value={formData.customerType}
                  onChange={(e) => handleChange('customerType', e.target.value as CustomerType)}
                  className="w-full border rounded px-3 py-2"
                  required
                >
                  <option value={CustomerType.INDIVIDUAL}>Individual</option>
                  <option value={CustomerType.BUSINESS}>Business</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Tax Registration Number</label>
                <input
                  type="text"
                  value={formData.taxRegistrationNumber}
                  onChange={(e) => handleChange('taxRegistrationNumber', e.target.value)}
                  className="w-full border rounded px-3 py-2"
                  placeholder="100000000000003"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="w-full border rounded px-3 py-2"
                  placeholder="customer@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  className="w-full border rounded px-3 py-2"
                  placeholder="+971501234567"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Address (English)</label>
                <textarea
                  value={formData.addressEn}
                  onChange={(e) => handleChange('addressEn', e.target.value)}
                  className="w-full border rounded px-3 py-2"
                  rows={3}
                  placeholder="123 Main St, Dubai"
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
                  placeholder="123 الشارع الرئيسي، دبي"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">City</label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => handleChange('city', e.target.value)}
                  className="w-full border rounded px-3 py-2"
                  placeholder="Dubai"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Country</label>
                <select
                  value={formData.country}
                  onChange={(e) => handleChange('country', e.target.value as Country)}
                  className="w-full border rounded px-3 py-2"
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
                <label className="block text-sm font-medium mb-1">Status</label>
                <select
                  value={formData.isActive ? 'active' : 'inactive'}
                  onChange={(e) => handleChange('isActive', e.target.value === 'active')}
                  className="w-full border rounded px-3 py-2"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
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
                {customer ? 'Update' : 'Create'} Customer
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}