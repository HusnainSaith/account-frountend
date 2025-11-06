'use client';

import { useState } from 'react';
import InvoiceList from '../../components/invoices/InvoiceList';
import InvoiceForm from '../../components/invoices/InvoiceForm';
import InvoiceStats from '../../components/invoices/InvoiceStats';
import { Invoice } from '../../types/invoice.types';

export default function InvoicesPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState<Invoice | undefined>();

  const handleCreateNew = () => {
    setEditingInvoice(undefined);
    setShowForm(true);
  };

  const handleEdit = (invoice: Invoice) => {
    setEditingInvoice(invoice);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingInvoice(undefined);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6">
        <InvoiceStats />
        
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold text-gray-900">Invoices</h1>
              <button
                onClick={handleCreateNew}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium"
              >
                Create Invoice
              </button>
            </div>
          </div>
          
          <InvoiceList onEdit={handleEdit} />
        </div>
      </div>

      {showForm && (
        <InvoiceForm
          invoice={editingInvoice}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
}