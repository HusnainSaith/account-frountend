'use client';

import { useState } from 'react';
import { useGetPaymentsQuery, useDeletePaymentMutation } from '../../redux/api/paymentApi';
import { Payment, PaymentMethod } from '../../types/payment.types';

interface PaymentListProps {
  onEdit: (payment: Payment) => void;
  invoiceId?: string;
}

export default function PaymentList({ onEdit, invoiceId }: PaymentListProps) {
  const { data: payments, isLoading } = useGetPaymentsQuery();
  const [deletePayment] = useDeletePaymentMutation();
  const [methodFilter, setMethodFilter] = useState<PaymentMethod | 'all'>('all');
  const [dateFilter, setDateFilter] = useState('');

  const handleDelete = async (id: string) => {
    if (confirm('Delete this payment?')) {
      await deletePayment(id);
    }
  };

  const filteredPayments = payments?.filter(payment => {
    const methodMatch = methodFilter === 'all' || payment.paymentMethod === methodFilter;
    const invoiceMatch = !invoiceId || payment.invoiceId === invoiceId;
    const dateMatch = !dateFilter || payment.paymentDate.startsWith(dateFilter);
    return methodMatch && invoiceMatch && dateMatch;
  }) || [];

  const totalAmount = filteredPayments.reduce((sum, payment) => sum + payment.amount, 0);

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="space-y-4">
      {/* Filters */}
      {!invoiceId && (
        <div className="flex space-x-4">
          <select 
            value={methodFilter} 
            onChange={(e) => setMethodFilter(e.target.value as PaymentMethod | 'all')}
            className="border rounded px-3 py-2"
          >
            <option value="all">All Methods</option>
            <option value={PaymentMethod.CASH}>Cash</option>
            <option value={PaymentMethod.BANK_TRANSFER}>Bank Transfer</option>
            <option value={PaymentMethod.CREDIT_CARD}>Credit Card</option>
            <option value={PaymentMethod.CHEQUE}>Cheque</option>
            <option value={PaymentMethod.ONLINE}>Online Payment</option>
          </select>
          
          <input
            type="month"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="border rounded px-3 py-2"
            placeholder="Filter by month"
          />
        </div>
      )}

      {/* Summary */}
      <div className="bg-blue-50 p-4 rounded-lg">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-blue-800">
            Total Payments: {filteredPayments.length}
          </span>
          <span className="text-lg font-bold text-blue-900">
            ${totalAmount.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              {!invoiceId && (
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Invoice</th>
              )}
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Method</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reference</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Notes</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredPayments.map((payment) => (
              <tr key={payment.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {new Date(payment.paymentDate).toLocaleDateString()}
                </td>
                {!invoiceId && (
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {payment.invoiceId.slice(-8)}
                  </td>
                )}
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  ${payment.amount.toFixed(2)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    payment.paymentMethod === PaymentMethod.CASH ? 'bg-green-100 text-green-800' :
                    payment.paymentMethod === PaymentMethod.BANK_TRANSFER ? 'bg-blue-100 text-blue-800' :
                    payment.paymentMethod === PaymentMethod.CREDIT_CARD ? 'bg-purple-100 text-purple-800' :
                    payment.paymentMethod === PaymentMethod.CHEQUE ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {payment.paymentMethod.replace('_', ' ')}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {payment.referenceNumber || 'N/A'}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
                  {payment.notes || 'N/A'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => onEdit(payment)}
                      className="text-blue-600 hover:text-blue-900"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(payment.id)}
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

      {filteredPayments.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No payments found matching the selected filters.
        </div>
      )}
    </div>
  );
}