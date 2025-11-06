'use client';

import { useState } from 'react';
import { useCreateTemplateMutation } from '../../redux/api/templateApi';
import { CreateTemplateRequest, TemplateType, Language, Country } from '../../types/template.types';

interface TemplateFormProps {
  onClose: () => void;
}

export default function TemplateForm({ onClose }: TemplateFormProps) {
  const [createTemplate] = useCreateTemplateMutation();
  
  const [formData, setFormData] = useState({
    name: '',
    nameAr: '',
    type: TemplateType.STANDARD,
    language: Language.EN,
    country: Country.UAE,
    isDefault: false,
    layout: {
      header: { show: true, height: 100 },
      footer: { show: true, height: 80 },
      logo: { show: true, position: 'left' },
      companyInfo: { show: true, position: 'right' },
      customerInfo: { show: true, position: 'left' },
      itemsTable: { show: true, columns: ['description', 'quantity', 'unitPrice', 'total'] },
      totals: { show: true, position: 'right' },
      notes: { show: true, position: 'bottom' }
    },
    styles: {
      primaryColor: '#2563eb',
      secondaryColor: '#64748b',
      fontFamily: 'Arial, sans-serif',
      fontSize: 12,
      headerBg: '#f8fafc',
      borderColor: '#e2e8f0'
    },
    description: '',
    descriptionAr: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createTemplate(formData as CreateTemplateRequest);
      onClose();
    } catch (error) {
      console.error('Error creating template:', error);
    }
  };

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLayoutChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      layout: { ...prev.layout, [field]: value }
    }));
  };

  const handleStyleChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      styles: { ...prev.styles, [field]: value }
    }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Create Invoice Template</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info */}
            <div className="border-b pb-6">
              <h3 className="text-lg font-medium mb-4">Basic Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Template Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className="w-full border rounded px-3 py-2"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Template Name (Arabic)</label>
                  <input
                    type="text"
                    value={formData.nameAr}
                    onChange={(e) => handleChange('nameAr', e.target.value)}
                    className="w-full border rounded px-3 py-2"
                    dir="rtl"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Template Type *</label>
                  <select
                    value={formData.type}
                    onChange={(e) => handleChange('type', e.target.value as TemplateType)}
                    className="w-full border rounded px-3 py-2"
                    required
                  >
                    <option value={TemplateType.STANDARD}>Standard</option>
                    <option value={TemplateType.MINIMAL}>Minimal</option>
                    <option value={TemplateType.DETAILED}>Detailed</option>
                    <option value={TemplateType.CUSTOM}>Custom</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Language *</label>
                  <select
                    value={formData.language}
                    onChange={(e) => handleChange('language', e.target.value as Language)}
                    className="w-full border rounded px-3 py-2"
                    required
                  >
                    <option value={Language.EN}>English</option>
                    <option value={Language.AR}>Arabic</option>
                  </select>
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
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="isDefault"
                    checked={formData.isDefault}
                    onChange={(e) => handleChange('isDefault', e.target.checked)}
                    className="mr-2"
                  />
                  <label htmlFor="isDefault" className="text-sm font-medium">
                    Set as default template
                  </label>
                </div>
              </div>
            </div>

            {/* Layout Settings */}
            <div className="border-b pb-6">
              <h3 className="text-lg font-medium mb-4">Layout Settings</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.layout.header.show}
                    onChange={(e) => handleLayoutChange('header', { ...formData.layout.header, show: e.target.checked })}
                    className="mr-2"
                  />
                  <label className="text-sm">Show Header</label>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.layout.footer.show}
                    onChange={(e) => handleLayoutChange('footer', { ...formData.layout.footer, show: e.target.checked })}
                    className="mr-2"
                  />
                  <label className="text-sm">Show Footer</label>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.layout.logo.show}
                    onChange={(e) => handleLayoutChange('logo', { ...formData.layout.logo, show: e.target.checked })}
                    className="mr-2"
                  />
                  <label className="text-sm">Show Logo</label>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.layout.companyInfo.show}
                    onChange={(e) => handleLayoutChange('companyInfo', { ...formData.layout.companyInfo, show: e.target.checked })}
                    className="mr-2"
                  />
                  <label className="text-sm">Show Company Info</label>
                </div>
              </div>
            </div>

            {/* Style Settings */}
            <div className="border-b pb-6">
              <h3 className="text-lg font-medium mb-4">Style Settings</h3>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Primary Color</label>
                  <input
                    type="color"
                    value={formData.styles.primaryColor}
                    onChange={(e) => handleStyleChange('primaryColor', e.target.value)}
                    className="w-full border rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Secondary Color</label>
                  <input
                    type="color"
                    value={formData.styles.secondaryColor}
                    onChange={(e) => handleStyleChange('secondaryColor', e.target.value)}
                    className="w-full border rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Font Size</label>
                  <input
                    type="number"
                    value={formData.styles.fontSize}
                    onChange={(e) => handleStyleChange('fontSize', parseInt(e.target.value))}
                    className="w-full border rounded px-3 py-2"
                    min="8"
                    max="24"
                  />
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => handleChange('description', e.target.value)}
                    className="w-full border rounded px-3 py-2"
                    rows={3}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Description (Arabic)</label>
                  <textarea
                    value={formData.descriptionAr}
                    onChange={(e) => handleChange('descriptionAr', e.target.value)}
                    className="w-full border rounded px-3 py-2"
                    rows={3}
                    dir="rtl"
                  />
                </div>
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
                Create Template
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}