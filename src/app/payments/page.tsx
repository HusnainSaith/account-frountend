'use client';

import { useState } from 'react';
import PaymentList from '../../components/payments/PaymentList';
import PaymentForm from '../../components/payments/PaymentForm';
import { Payment } from '../../types/payment.types';

export default function PaymentsPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingPayment, setEditingPayment] = useState<Payment | undefined>();

  const handleCreateNew = () => {
    setEditingPayment(undefined);
    setShowForm(true);
  };

  const handleEdit = (payment: Payment) => {
    setEditingPayment(payment);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingPayment(undefined);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6">
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold text-gray-900">Payments</h1>
              <button
                onClick={handleCreateNew}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium"
              >
                Record Payment
              </button>
            </div>
          </div>
          
          <div className="p-6">
            <PaymentList onEdit={handleEdit} />
          </div>
        </div>
      </div>

      {showForm && (
        <PaymentForm
          payment={editingPayment}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
}