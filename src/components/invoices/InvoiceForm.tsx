'use client';

import { useState } from 'react';
import { useCreateInvoiceMutation, useUpdateInvoiceMutation } from '../../redux/api/invoiceApi';
import { CreateInvoiceRequest, UpdateInvoiceRequest, Invoice, InvoiceLine } from '../../types/invoice.types';

interface InvoiceFormProps {
  invoice?: Invoice;
  onClose: () => void;
}

export default function InvoiceForm({ invoice, onClose }: InvoiceFormProps) {
  const [createInvoice] = useCreateInvoiceMutation();
  const [updateInvoice] = useUpdateInvoiceMutation();
  
  const [formData, setFormData] = useState({
    customerId: invoice?.customerId || '',
    invoiceType: invoice?.invoiceType || 'full',
    issueDate: invoice?.issueDate?.split('T')[0] || '',
    dueDate: invoice?.dueDate?.split('T')[0] || '',
    supplyDate: invoice?.supplyDate?.split('T')[0] || '',
    currency: invoice?.currency || 'AED',
    exchangeRate: invoice?.exchangeRate || 1,
    discountTotal: invoice?.discountTotal || 0,
    notes: invoice?.notes || '',
    notesEn: invoice?.notesEn || '',
    notesAr: invoice?.notesAr || '',
    paymentMethodNote: invoice?.paymentMethodNote || '',
    lines: invoice?.lines || [{ 
      itemId: '',
      description: '', 
      descriptionEn: '',
      descriptionAr: '',
      quantity: 1, 
      unitPrice: 0, 
      discountAmount: 0,
      taxRatePercent: 5 
    }]
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (invoice) {
        await updateInvoice({ id: invoice.id, data: formData as UpdateInvoiceRequest });
      } else {
        await createInvoice(formData as CreateInvoiceRequest);
      }
      onClose();
    } catch (error) {
      console.error('Error saving invoice:', error);
    }
  };

  const addLine = () => {
    setFormData(prev => ({
      ...prev,
      lines: [...prev.lines, { 
        itemId: '',
        description: '', 
        descriptionEn: '',
        descriptionAr: '',
        quantity: 1, 
        unitPrice: 0, 
        discountAmount: 0,
        taxRatePercent: 5 
      }]
    }));
  };

  const updateLine = (index: number, field: keyof InvoiceLine, value: any) => {
    setFormData(prev => ({
      ...prev,
      lines: prev.lines.map((line, i) => 
        i === index ? { ...line, [field]: value } : line
      )
    }));
  };

  const removeLine = (index: number) => {
    setFormData(prev => ({
      ...prev,
      lines: prev.lines.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">
              {invoice ? 'Edit Invoice' : 'Create Invoice'}
            </h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Customer ID *</label>
                <input
                  type="text"
                  value={formData.customerId}
                  onChange={(e) => setFormData(prev => ({ ...prev, customerId: e.target.value }))}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Invoice Type</label>
                <select
                  value={formData.invoiceType}
                  onChange={(e) => setFormData(prev => ({ ...prev, invoiceType: e.target.value }))}
                  className="w-full border rounded px-3 py-2"
                >
                  <option value="full">Full</option>
                  <option value="partial">Partial</option>
                  <option value="credit">Credit</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Currency *</label>
                <select
                  value={formData.currency}
                  onChange={(e) => setFormData(prev => ({ ...prev, currency: e.target.value }))}
                  className="w-full border rounded px-3 py-2"
                >
                  <option value="AED">AED</option>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="SAR">SAR</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Issue Date *</label>
                <input
                  type="date"
                  value={formData.issueDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, issueDate: e.target.value }))}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Due Date *</label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, dueDate: e.target.value }))}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Supply Date</label>
                <input
                  type="date"
                  value={formData.supplyDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, supplyDate: e.target.value }))}
                  className="w-full border rounded px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Exchange Rate</label>
                <input
                  type="number"
                  value={formData.exchangeRate}
                  onChange={(e) => setFormData(prev => ({ ...prev, exchangeRate: parseFloat(e.target.value) || 1 }))}
                  className="w-full border rounded px-3 py-2"
                  min="0"
                  step="0.01"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Total Discount</label>
                <input
                  type="number"
                  value={formData.discountTotal}
                  onChange={(e) => setFormData(prev => ({ ...prev, discountTotal: parseFloat(e.target.value) || 0 }))}
                  className="w-full border rounded px-3 py-2"
                  min="0"
                  step="0.01"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Notes</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                  className="w-full border rounded px-3 py-2"
                  rows={2}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Notes (English)</label>
                <textarea
                  value={formData.notesEn}
                  onChange={(e) => setFormData(prev => ({ ...prev, notesEn: e.target.value }))}
                  className="w-full border rounded px-3 py-2"
                  rows={2}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Notes (Arabic)</label>
                <textarea
                  value={formData.notesAr}
                  onChange={(e) => setFormData(prev => ({ ...prev, notesAr: e.target.value }))}
                  className="w-full border rounded px-3 py-2"
                  rows={2}
                  dir="rtl"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Payment Method Note</label>
                <textarea
                  value={formData.paymentMethodNote}
                  onChange={(e) => setFormData(prev => ({ ...prev, paymentMethodNote: e.target.value }))}
                  className="w-full border rounded px-3 py-2"
                  rows={2}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium">Line Items</h3>
                <button
                  type="button"
                  onClick={addLine}
                  className="bg-green-500 text-white px-3 py-1 rounded text-sm"
                >
                  Add Line
                </button>
              </div>

              <div className="space-y-4">
                {formData.lines.map((line, index) => (
                  <div key={index} className="border rounded-lg p-4 bg-gray-50">
                    <div className="grid grid-cols-3 gap-3 mb-3">
                      <div>
                        <label className="block text-xs font-medium mb-1">Item ID</label>
                        <input
                          type="text"
                          value={line.itemId || ''}
                          onChange={(e) => updateLine(index, 'itemId', e.target.value)}
                          className="w-full border rounded px-2 py-1 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1">Quantity *</label>
                        <input
                          type="number"
                          value={line.quantity}
                          onChange={(e) => updateLine(index, 'quantity', parseFloat(e.target.value) || 0)}
                          className="w-full border rounded px-2 py-1 text-sm"
                          min="0.01"
                          step="0.01"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1">Unit Price *</label>
                        <input
                          type="number"
                          value={line.unitPrice}
                          onChange={(e) => updateLine(index, 'unitPrice', parseFloat(e.target.value) || 0)}
                          className="w-full border rounded px-2 py-1 text-sm"
                          min="0"
                          step="0.01"
                          required
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3 mb-3">
                      <div>
                        <label className="block text-xs font-medium mb-1">Description</label>
                        <input
                          type="text"
                          value={line.description || ''}
                          onChange={(e) => updateLine(index, 'description', e.target.value)}
                          className="w-full border rounded px-2 py-1 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1">Description (EN)</label>
                        <input
                          type="text"
                          value={line.descriptionEn || ''}
                          onChange={(e) => updateLine(index, 'descriptionEn', e.target.value)}
                          className="w-full border rounded px-2 py-1 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1">Description (AR)</label>
                        <input
                          type="text"
                          value={line.descriptionAr || ''}
                          onChange={(e) => updateLine(index, 'descriptionAr', e.target.value)}
                          className="w-full border rounded px-2 py-1 text-sm"
                          dir="rtl"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-3 items-end">
                      <div>
                        <label className="block text-xs font-medium mb-1">Discount Amount</label>
                        <input
                          type="number"
                          value={line.discountAmount || 0}
                          onChange={(e) => updateLine(index, 'discountAmount', parseFloat(e.target.value) || 0)}
                          className="w-full border rounded px-2 py-1 text-sm"
                          min="0"
                          step="0.01"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1">Tax Rate % *</label>
                        <input
                          type="number"
                          value={line.taxRatePercent}
                          onChange={(e) => updateLine(index, 'taxRatePercent', parseFloat(e.target.value) || 0)}
                          className="w-full border rounded px-2 py-1 text-sm"
                          min="0"
                          step="0.01"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1">Line Total</label>
                        <div className="text-sm py-1 font-medium">
                          {(((line.quantity * line.unitPrice) - (line.discountAmount || 0)) * (1 + line.taxRatePercent / 100)).toFixed(2)}
                        </div>
                      </div>
                      <div>
                        <button
                          type="button"
                          onClick={() => removeLine(index)}
                          className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
                          disabled={formData.lines.length === 1}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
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
                {invoice ? 'Update' : 'Create'} Invoice
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}