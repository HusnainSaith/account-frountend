'use client';

import { useState } from 'react';
import TemplateList from '../../components/templates/TemplateList';
import TemplateForm from '../../components/templates/TemplateForm';
import TemplatePreview from '../../components/templates/TemplatePreview';
import { InvoiceTemplate } from '../../types/template.types';

export default function TemplatesPage() {
  const [showForm, setShowForm] = useState(false);
  const [previewTemplate, setPreviewTemplate] = useState<InvoiceTemplate | null>(null);

  const handleCreateNew = () => {
    setShowForm(true);
  };

  const handlePreview = (template: InvoiceTemplate) => {
    setPreviewTemplate(template);
  };

  const handleCloseForm = () => {
    setShowForm(false);
  };

  const handleClosePreview = () => {
    setPreviewTemplate(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Invoice Templates</h1>
          <p className="text-gray-600">
            Manage and customize your invoice templates for different countries and languages.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900">Templates</h2>
              <button
                onClick={handleCreateNew}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium"
              >
                Create Template
              </button>
            </div>
          </div>
          
          <div className="p-6">
            <TemplateList onEdit={handlePreview} />
          </div>
        </div>
      </div>

      {showForm && (
        <TemplateForm onClose={handleCloseForm} />
      )}

      {previewTemplate && (
        <TemplatePreview 
          template={previewTemplate} 
          onClose={handleClosePreview} 
        />
      )}
    </div>
  );
}