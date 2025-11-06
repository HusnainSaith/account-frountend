'use client';

import { useGetInvoicesQuery, useDeleteInvoiceMutation } from '../../redux/api/invoiceApi';
import { InvoiceStatus, Invoice } from '../../types/invoice.types';
import { useState } from 'react';
import InvoiceActions from './InvoiceActions';
import PdfGenerator from '../pdf/PdfGenerator';

interface InvoiceListProps {
  onEdit?: (invoice: Invoice) => void;
}

export default function InvoiceList({ onEdit }: InvoiceListProps) {
  const [statusFilter, setStatusFilter] = useState<InvoiceStatus | undefined>();
  const { data: invoices, isLoading } = useGetInvoicesQuery(statusFilter);
  const [deleteInvoice] = useDeleteInvoiceMutation();

  const handleDelete = async (id: string) => {
    if (confirm('Delete this invoice?')) {
      await deleteInvoice(id);
    }
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Invoices</h1>
        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Create Invoice
        </button>
      </div>

      <div className="mb-4">
        <select 
          value={statusFilter || ''} 
          onChange={(e) => setStatusFilter(e.target.value as InvoiceStatus || undefined)}
          className="border rounded px-3 py-2"
        >
          <option value="">All Status</option>
          <option value={InvoiceStatus.DRAFT}>Draft</option>
          <option value={InvoiceStatus.SENT}>Sent</option>
          <option value={InvoiceStatus.PAID}>Paid</option>
          <option value={InvoiceStatus.OVERDUE}>Overdue</option>
          <option value={InvoiceStatus.CANCELLED}>Cancelled</option>
        </select>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Invoice #</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {invoices?.map((invoice) => (
              <tr key={invoice.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {invoice.invoiceNumber}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {invoice.customerId}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {invoice.currency} {invoice.totalAmount}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    invoice.status === InvoiceStatus.PAID ? 'bg-green-100 text-green-800' :
                    invoice.status === InvoiceStatus.SENT ? 'bg-blue-100 text-blue-800' :
                    invoice.status === InvoiceStatus.OVERDUE ? 'bg-red-100 text-red-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {invoice.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(invoice.dueDate).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex flex-col space-y-2">
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => onEdit?.(invoice)}
                        className="text-blue-600 hover:text-blue-900 text-sm"
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => handleDelete(invoice.id)}
                        className="text-red-600 hover:text-red-900 text-sm"
                      >
                        Delete
                      </button>
                    </div>
                    <InvoiceActions invoice={invoice} />
                    <PdfGenerator invoiceId={invoice.id} invoiceNumber={invoice.invoiceNumber} />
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