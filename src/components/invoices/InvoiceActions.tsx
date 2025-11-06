'use client';

import { 
  useMarkAsSentMutation, 
  useMarkAsPaidMutation, 
  useGeneratePdfMutation,
  useDuplicateInvoiceMutation,
  useValidateComplianceMutation 
} from '../../redux/api/invoiceApi';
import { Invoice, InvoiceStatus } from '../../types/invoice.types';

interface InvoiceActionsProps {
  invoice: Invoice;
}

export default function InvoiceActions({ invoice }: InvoiceActionsProps) {
  const [markAsSent] = useMarkAsSentMutation();
  const [markAsPaid] = useMarkAsPaidMutation();
  const [generatePdf] = useGeneratePdfMutation();
  const [duplicateInvoice] = useDuplicateInvoiceMutation();
  const [validateCompliance] = useValidateComplianceMutation();

  const handleMarkAsSent = async () => {
    await markAsSent(invoice.id);
  };

  const handleMarkAsPaid = async () => {
    await markAsPaid(invoice.id);
  };

  const handleGeneratePdf = async (lang: 'en' | 'ar' = 'en') => {
    try {
      const result = await generatePdf({ id: invoice.id, lang });
      console.log('PDF generated:', result);
    } catch (error) {
      console.error('Error generating PDF:', error);
    }
  };

  const handleDuplicate = async () => {
    await duplicateInvoice(invoice.id);
  };

  const handleValidateCompliance = async () => {
    try {
      const result = await validateCompliance(invoice.id);
      alert(`Compliance: ${result.data?.valid ? 'Valid' : 'Invalid'} - ${result.data?.message}`);
    } catch (error) {
      console.error('Error validating compliance:', error);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {invoice.status === InvoiceStatus.DRAFT && (
        <button
          onClick={handleMarkAsSent}
          className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
        >
          Mark as Sent
        </button>
      )}
      
      {(invoice.status === InvoiceStatus.SENT || invoice.status === InvoiceStatus.OVERDUE) && (
        <button
          onClick={handleMarkAsPaid}
          className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
        >
          Mark as Paid
        </button>
      )}

      <button
        onClick={() => handleGeneratePdf('en')}
        className="px-3 py-1 bg-purple-500 text-white rounded text-sm hover:bg-purple-600"
      >
        PDF (EN)
      </button>

      <button
        onClick={() => handleGeneratePdf('ar')}
        className="px-3 py-1 bg-purple-500 text-white rounded text-sm hover:bg-purple-600"
      >
        PDF (AR)
      </button>

      <button
        onClick={handleDuplicate}
        className="px-3 py-1 bg-gray-500 text-white rounded text-sm hover:bg-gray-600"
      >
        Duplicate
      </button>

      <button
        onClick={handleValidateCompliance}
        className="px-3 py-1 bg-orange-500 text-white rounded text-sm hover:bg-orange-600"
      >
        Validate
      </button>
    </div>
  );
}