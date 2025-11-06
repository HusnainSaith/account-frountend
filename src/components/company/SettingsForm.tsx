'use client';

import { useState } from 'react';
import React from 'react';
import { useGetSettingsQuery, useUpdateSettingsMutation } from '../../redux/api/companyApi';
import { UpdateSettingsRequest } from '../../types/company.types';

export default function SettingsForm() {
  const { data: settings, isLoading } = useGetSettingsQuery();
  const [updateSettings, { isLoading: isUpdating }] = useUpdateSettingsMutation();

  const [formData, setFormData] = useState<UpdateSettingsRequest>({
    invoicePrefix: 'INV',
    nextInvoiceNumber: 1,
    invoiceDueDays: 30,
    invoiceFooter: '',
    invoiceFooterAr: '',
    emailSignature: '',
    emailSignatureAr: '',
    defaultPaymentTerms: 30,
    enableWhatsappInvoicing: false,
    enablePayrollModule: false,
    enableCorporateTax: false,
  });

  // Update form data when settings data loads
  React.useEffect(() => {
    if (settings) {
      setFormData({
        invoicePrefix: settings.invoicePrefix || 'INV',
        nextInvoiceNumber: settings.nextInvoiceNumber || 1,
        invoiceDueDays: settings.invoiceDueDays || 30,
        invoiceFooter: settings.invoiceFooter || '',
        invoiceFooterAr: settings.invoiceFooterAr || '',
        emailSignature: settings.emailSignature || '',
        emailSignatureAr: settings.emailSignatureAr || '',
        defaultPaymentTerms: settings.defaultPaymentTerms || 30,
        enableWhatsappInvoicing: settings.enableWhatsappInvoicing || false,
        enablePayrollModule: settings.enablePayrollModule || false,
        enableCorporateTax: settings.enableCorporateTax || false,
      });
    }
  }, [settings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateSettings(formData);
      alert('Settings updated successfully');
    } catch (error) {
      console.error('Error updating settings:', error);
    }
  };

  const handleChange = (field: keyof UpdateSettingsRequest, value: string | number | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold mb-6">Company Settings</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="border-b pb-6">
          <h3 className="text-lg font-medium mb-4">Invoice Settings</h3>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Invoice Prefix</label>
              <input
                type="text"
                value={formData.invoicePrefix}
                onChange={(e) => handleChange('invoicePrefix', e.target.value)}
                className="w-full border rounded px-3 py-2"
                placeholder="INV"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Next Invoice Number</label>
              <input
                type="number"
                value={formData.nextInvoiceNumber}
                onChange={(e) => handleChange('nextInvoiceNumber', parseInt(e.target.value) || 1)}
                className="w-full border rounded px-3 py-2"
                min="1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Invoice Due Days</label>
              <input
                type="number"
                value={formData.invoiceDueDays}
                onChange={(e) => handleChange('invoiceDueDays', parseInt(e.target.value) || 30)}
                className="w-full border rounded px-3 py-2"
                min="1"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium mb-1">Invoice Footer (English)</label>
              <textarea
                value={formData.invoiceFooter}
                onChange={(e) => handleChange('invoiceFooter', e.target.value)}
                className="w-full border rounded px-3 py-2"
                rows={3}
                placeholder="Thank you for your business!"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Invoice Footer (Arabic)</label>
              <textarea
                value={formData.invoiceFooterAr}
                onChange={(e) => handleChange('invoiceFooterAr', e.target.value)}
                className="w-full border rounded px-3 py-2"
                rows={3}
                dir="rtl"
                placeholder="شكراً لتعاملكم معنا!"
              />
            </div>
          </div>
        </div>

        <div className="border-b pb-6">
          <h3 className="text-lg font-medium mb-4">Email Settings</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Email Signature (English)</label>
              <textarea
                value={formData.emailSignature}
                onChange={(e) => handleChange('emailSignature', e.target.value)}
                className="w-full border rounded px-3 py-2"
                rows={4}
                placeholder="Best regards,&#10;Company Name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email Signature (Arabic)</label>
              <textarea
                value={formData.emailSignatureAr}
                onChange={(e) => handleChange('emailSignatureAr', e.target.value)}
                className="w-full border rounded px-3 py-2"
                rows={4}
                dir="rtl"
                placeholder="مع أطيب التحيات،&#10;اسم الشركة"
              />
            </div>
          </div>
        </div>

        <div className="border-b pb-6">
          <h3 className="text-lg font-medium mb-4">Payment Settings</h3>
          <div>
            <label className="block text-sm font-medium mb-1">Default Payment Terms (Days)</label>
            <input
              type="number"
              value={formData.defaultPaymentTerms}
              onChange={(e) => handleChange('defaultPaymentTerms', parseInt(e.target.value) || 30)}
              className="w-full border rounded px-3 py-2 max-w-xs"
              min="1"
            />
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium mb-4">Module Settings</h3>
          <div className="space-y-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="whatsapp"
                checked={formData.enableWhatsappInvoicing}
                onChange={(e) => handleChange('enableWhatsappInvoicing', e.target.checked)}
                className="mr-3"
              />
              <label htmlFor="whatsapp" className="text-sm font-medium">
                Enable WhatsApp Invoicing Feature
              </label>
            </div>
            
            <div className="flex items-center">
              <input
                type="checkbox"
                id="payroll"
                checked={formData.enablePayrollModule}
                onChange={(e) => handleChange('enablePayrollModule', e.target.checked)}
                className="mr-3"
              />
              <label htmlFor="payroll" className="text-sm font-medium">
                Enable Payroll Module
              </label>
            </div>
            
            <div className="flex items-center">
              <input
                type="checkbox"
                id="corporateTax"
                checked={formData.enableCorporateTax}
                onChange={(e) => handleChange('enableCorporateTax', e.target.checked)}
                className="mr-3"
              />
              <label htmlFor="corporateTax" className="text-sm font-medium">
                Enable Corporate Tax Module
              </label>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-6">
          <button
            type="submit"
            disabled={isUpdating}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded font-medium disabled:opacity-50"
          >
            {isUpdating ? 'Updating...' : 'Update Settings'}
          </button>
        </div>
      </form>
    </div>
  );
}