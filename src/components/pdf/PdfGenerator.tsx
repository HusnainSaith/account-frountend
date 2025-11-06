'use client';

import { useState } from 'react';
import { useGenerateInvoicePdfMutation } from '../../redux/api/pdfApi';
import { Language } from '../../types/pdf.types';

interface PdfGeneratorProps {
  invoiceId: string;
  invoiceNumber?: string;
}

export default function PdfGenerator({ invoiceId, invoiceNumber }: PdfGeneratorProps) {
  const [generatePdf, { isLoading }] = useGenerateInvoicePdfMutation();
  const [language, setLanguage] = useState<Language>(Language.EN);

  const handleDownload = async () => {
    try {
      const result = await generatePdf({ invoiceId, language });
      
      if (result.data) {
        const blob = result.data as Blob;
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `invoice-${invoiceNumber || invoiceId}-${language}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      }
    } catch (error) {
      console.error('Error generating PDF:', error);
    }
  };

  const handlePreview = () => {
    const previewUrl = `/api/pdf/invoice/${invoiceId}/preview?lang=${language}`;
    window.open(previewUrl, '_blank');
  };

  return (
    <div className="flex items-center space-x-3">
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value as Language)}
        className="border rounded px-2 py-1 text-sm"
      >
        <option value={Language.EN}>English</option>
        <option value={Language.AR}>Arabic</option>
      </select>

      <button
        onClick={handlePreview}
        className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded text-sm"
      >
        Preview
      </button>

      <button
        onClick={handleDownload}
        disabled={isLoading}
        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm disabled:opacity-50"
      >
        {isLoading ? 'Generating...' : 'Download PDF'}
      </button>
    </div>
  );
}