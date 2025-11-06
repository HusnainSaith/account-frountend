'use client';

import { useRenderTemplateMutation } from '../../redux/api/templateApi';
import { InvoiceTemplate } from '../../types/template.types';
import { useState } from 'react';

interface TemplatePreviewProps {
  template: InvoiceTemplate;
  onClose: () => void;
}

export default function TemplatePreview({ template, onClose }: TemplatePreviewProps) {
  const [renderTemplate] = useRenderTemplateMutation();
  const [renderedHtml, setRenderedHtml] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const sampleInvoiceData = {
    invoiceNumber: 'INV-001',
    issueDate: '2024-01-15',
    dueDate: '2024-02-15',
    company: {
      name: 'Sample Company LLC',
      address: '123 Business St, Dubai, UAE',
      phone: '+971501234567',
      email: 'info@sample.com'
    },
    customer: {
      name: 'John Doe',
      address: '456 Customer Ave, Dubai, UAE',
      phone: '+971509876543'
    },
    items: [
      { description: 'Professional Services', quantity: 1, unitPrice: 1000, total: 1000 },
      { description: 'Consultation', quantity: 2, unitPrice: 500, total: 1000 }
    ],
    subtotal: 2000,
    tax: 100,
    total: 2100,
    currency: 'AED'
  };

  const handlePreview = async () => {
    setIsLoading(true);
    try {
      const result = await renderTemplate({ 
        id: template.id, 
        invoiceData: sampleInvoiceData 
      });
      setRenderedHtml(result.data?.html || '');
    } catch (error) {
      console.error('Error rendering template:', error);
      setRenderedHtml('<p>Error rendering template preview</p>');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-4 border-b flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold">{template.name} Preview</h2>
            <p className="text-sm text-gray-600">
              {template.type} • {template.language.toUpperCase()} • {template.country}
            </p>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={handlePreview}
              disabled={isLoading}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
            >
              {isLoading ? 'Rendering...' : 'Generate Preview'}
            </button>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              ✕
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-4">
          {!renderedHtml && !isLoading && (
            <div className="text-center py-12 text-gray-500">
              <p>Click "Generate Preview" to see how this template will look with sample data.</p>
            </div>
          )}

          {isLoading && (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
              <p className="mt-4 text-gray-600">Rendering template...</p>
            </div>
          )}

          {renderedHtml && (
            <div className="border rounded-lg overflow-hidden">
              <div 
                className="p-6 bg-white"
                dangerouslySetInnerHTML={{ __html: renderedHtml }}
              />
            </div>
          )}
        </div>

        <div className="p-4 border-t bg-gray-50">
          <div className="flex justify-between items-center text-sm text-gray-600">
            <div>
              <span className="font-medium">Template Info:</span> 
              Created {new Date(template.createdAt).toLocaleDateString()}
            </div>
            <div>
              {template.isDefault && (
                <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                  Default Template
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}