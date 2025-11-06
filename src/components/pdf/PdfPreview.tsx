'use client';

import { useState } from 'react';
import { Language } from '../../types/pdf.types';

interface PdfPreviewProps {
  invoiceId: string;
  onClose: () => void;
}

export default function PdfPreview({ invoiceId, onClose }: PdfPreviewProps) {
  const [language, setLanguage] = useState<Language>(Language.EN);
  const [isLoading, setIsLoading] = useState(true);

  const previewUrl = `/api/pdf/invoice/${invoiceId}/preview?lang=${language}`;

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);
    setIsLoading(true);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-4 border-b flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <h2 className="text-xl font-bold">PDF Preview</h2>
            <select
              value={language}
              onChange={(e) => handleLanguageChange(e.target.value as Language)}
              className="border rounded px-3 py-2"
            >
              <option value={Language.EN}>English</option>
              <option value={Language.AR}>Arabic</option>
            </select>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            ✕
          </button>
        </div>

        <div className="flex-1 relative">
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
          )}
          
          <iframe
            src={previewUrl}
            className="w-full h-full border-0"
            onLoad={() => setIsLoading(false)}
            title="PDF Preview"
          />
        </div>

        <div className="p-4 border-t bg-gray-50">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">
              Preview in {language === Language.EN ? 'English' : 'Arabic'}
            </span>
            <a
              href={`/api/pdf/invoice/${invoiceId}?lang=${language}`}
              download
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
            >
              Download PDF
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}