'use client';

import { useState } from 'react';
import { useCreatePaymentMutation, useUpdatePaymentMutation } from '../../redux/api/paymentApi';
import { useGetInvoicesQuery } from '../../redux/api/invoiceApi';
import { CreatePaymentRequest, UpdatePaymentRequest, Payment, PaymentMethod } from '../../types/payment.types';

interface PaymentFormProps {
  payment?: Payment;
  invoiceId?: string;
  onClose: () => void;
}

export default function PaymentForm({ payment, invoiceId, onClose }: PaymentFormProps) {
  const [createPayment] = useCreatePaymentMutation();
  const [updatePayment] = useUpdatePaymentMutation();
  const { data: invoices } = useGetInvoicesQuery(undefined);
  
  const [formData, setFormData] = useState({
    invoiceId: payment?.invoiceId || invoiceId || '',
    paymentDate: payment?.paymentDate?.split('T')[0] || new Date().toISOString().split('T')[0],
    amount: payment?.amount || 0,
    paymentMethod: payment?.paymentMethod || PaymentMethod.CASH,
    referenceNumber: payment?.referenceNumber || '',
    notes: payment?.notes || '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (payment) {
        await updatePayment({ id: payment.id, data: formData as UpdatePaymentRequest });
      } else {
        await createPayment(formData as CreatePaymentRequest);
      }
      onClose();
    } catch (error) {
      console.error('Error saving payment:', error);
    }
  };

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const selectedInvoice = invoices?.find(inv => inv.id === formData.invoiceId);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">
              {payment ? 'Edit Payment' : 'Record Payment'}
            </h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-1">Invoice *</label>
              <select
                value={formData.invoiceId}
                onChange={(e) => handleChange('invoiceId', e.target.value)}
                className="w-full border rounded px-3 py-2"
                required
                disabled={!!invoiceId}
              >
                <option value="">Select Invoice</option>
                {invoices?.map((invoice) => (
                  <option key={invoice.id} value={invoice.id}>
                    {invoice.invoiceNumber} - {invoice.currency} {invoice.totalAmount}
                  </option>
                ))}
              </select>
              {selectedInvoice && (
                <div className="mt-2 p-3 bg-gray-50 rounded text-sm">
                  <div>Invoice: {selectedInvoice.invoiceNumber}</div>
                  <div>Total: {selectedInvoice.currency} {selectedInvoice.totalAmount}</div>
                  <div>Status: {selectedInvoice.status}</div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Payment Date *</label>
                <input
                  type="date"
                  value={formData.paymentDate}
                  onChange={(e) => handleChange('paymentDate', e.target.value)}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Amount *</label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) => handleChange('amount', parseFloat(e.target.value) || 0)}
                  className="w-full border rounded px-3 py-2"
                  min="0"
                  step="0.01"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Payment Method *</label>
              <select
                value={formData.paymentMethod}
                onChange={(e) => handleChange('paymentMethod', e.target.value as PaymentMethod)}
                className="w-full border rounded px-3 py-2"
                required
              >
                <option value={PaymentMethod.CASH}>Cash</option>
                <option value={PaymentMethod.BANK_TRANSFER}>Bank Transfer</option>
                <option value={PaymentMethod.CREDIT_CARD}>Credit Card</option>
                <option value={PaymentMethod.CHEQUE}>Cheque</option>
                <option value={PaymentMethod.ONLINE}>Online Payment</option>
              </select>
            </div>

            {(formData.paymentMethod === PaymentMethod.BANK_TRANSFER || 
              formData.paymentMethod === PaymentMethod.CREDIT_CARD ||
              formData.paymentMethod === PaymentMethod.CHEQUE ||
              formData.paymentMethod === PaymentMethod.ONLINE) && (
              <div>
                <label className="block text-sm font-medium mb-1">Reference Number</label>
                <input
                  type="text"
                  value={formData.referenceNumber}
                  onChange={(e) => handleChange('referenceNumber', e.target.value)}
                  className="w-full border rounded px-3 py-2"
                  placeholder="Transaction/Reference Number"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium mb-1">Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => handleChange('notes', e.target.value)}
                className="w-full border rounded px-3 py-2"
                rows={3}
                placeholder="Payment notes or additional information"
              />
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
                {payment ? 'Update' : 'Record'} Payment
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}