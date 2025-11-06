'use client';

import { useState } from 'react';
import { useGetCustomersQuery, useDeleteCustomerMutation, useValidateTrnMutation } from '../../redux/api/customerApi';
import { Customer, CustomerType } from '../../types/customer.types';

interface CustomerListProps {
  onEdit: (customer: Customer) => void;
}

export default function CustomerList({ onEdit }: CustomerListProps) {
  const { data: customers, isLoading } = useGetCustomersQuery();
  const [deleteCustomer] = useDeleteCustomerMutation();
  const [validateTrn] = useValidateTrnMutation();
  const [typeFilter, setTypeFilter] = useState<CustomerType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');

  const handleDelete = async (id: string) => {
    if (confirm('Deactivate this customer?')) {
      await deleteCustomer(id);
    }
  };

  const handleValidateTrn = async (id: string) => {
    try {
      const result = await validateTrn(id);
      alert(`TRN Validation: ${result.data?.valid ? 'Valid' : 'Invalid'} - ${result.data?.message}`);
    } catch (error) {
      console.error('Error validating TRN:', error);
    }
  };

  const filteredCustomers = customers?.filter(customer => {
    const typeMatch = typeFilter === 'all' || customer.customerType === typeFilter;
    const statusMatch = statusFilter === 'all' || 
      (statusFilter === 'active' && customer.isActive) ||
      (statusFilter === 'inactive' && !customer.isActive);
    return typeMatch && statusMatch;
  }) || [];

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex space-x-4">
        <select 
          value={typeFilter} 
          onChange={(e) => setTypeFilter(e.target.value as CustomerType | 'all')}
          className="border rounded px-3 py-2"
        >
          <option value="all">All Types</option>
          <option value={CustomerType.INDIVIDUAL}>Individual</option>
          <option value={CustomerType.BUSINESS}>Business</option>
        </select>
        
        <select 
          value={statusFilter} 
          onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'inactive')}
          className="border rounded px-3 py-2"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">TRN</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredCustomers.map((customer) => (
              <tr key={customer.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{customer.nameEn}</div>
                    {customer.nameAr && (
                      <div className="text-sm text-gray-500" dir="rtl">{customer.nameAr}</div>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    customer.customerType === CustomerType.BUSINESS 
                      ? 'bg-blue-100 text-blue-800' 
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {customer.customerType}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <div>{customer.email}</div>
                  <div>{customer.phone}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {customer.taxRegistrationNumber || 'N/A'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    customer.isActive 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {customer.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => onEdit(customer)}
                      className="text-blue-600 hover:text-blue-900"
                    >
                      Edit
                    </button>
                    {customer.taxRegistrationNumber && (
                      <button 
                        onClick={() => handleValidateTrn(customer.id)}
                        className="text-green-600 hover:text-green-900"
                      >
                        Validate TRN
                      </button>
                    )}
                    <button 
                      onClick={() => handleDelete(customer.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      Deactivate
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}