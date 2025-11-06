'use client';

import { useState } from 'react';
import { useGenerateInvoicePdfMutation } from '../../redux/api/pdfApi';
import { Language, PdfType } from '../../types/pdf.types';

interface BulkPdfGeneratorProps {
  entityIds: string[];
  entityType: PdfType;
  onClose: () => void;
}

export default function BulkPdfGenerator({ entityIds, entityType, onClose }: BulkPdfGeneratorProps) {
  const [generatePdf] = useGenerateInvoicePdfMutation();
  const [language, setLanguage] = useState<Language>(Language.EN);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleBulkGenerate = async () => {
    setIsGenerating(true);
    setProgress(0);

    try {
      for (let i = 0; i < entityIds.length; i++) {
        const entityId = entityIds[i];
        
        if (entityType === PdfType.INVOICE) {
          const result = await generatePdf({ invoiceId: entityId, language });
          
          if (result.data) {
            const blob = result.data as Blob;
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `${entityType}-${entityId}-${language}.pdf`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
          }
        }

        setProgress(((i + 1) / entityIds.length) * 100);
        
        // Small delay to prevent overwhelming the server
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    } catch (error) {
      console.error('Error generating bulk PDFs:', error);
    } finally {
      setIsGenerating(false);
      setProgress(0);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-md w-full">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Bulk PDF Generation</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              ✕
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600 mb-2">
                Generate PDFs for {entityIds.length} {entityType}(s)
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="w-full border rounded px-3 py-2"
                disabled={isGenerating}
              >
                <option value={Language.EN}>English</option>
                <option value={Language.AR}>Arabic</option>
              </select>
            </div>

            {isGenerating && (
              <div>
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Progress</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex justify-end space-x-3 pt-4">
              <button
                onClick={onClose}
                disabled={isGenerating}
                className="px-4 py-2 border rounded text-gray-600 hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleBulkGenerate}
                disabled={isGenerating}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
              >
                {isGenerating ? 'Generating...' : 'Generate All PDFs'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}