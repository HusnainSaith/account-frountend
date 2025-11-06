import { baseApi } from './baseApi';
import { CreateInvoiceRequest, UpdateInvoiceRequest, Invoice, InvoiceStats, InvoiceStatus } from '../../types/invoice.types';

export const invoiceApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getInvoices: builder.query<Invoice[], InvoiceStatus | undefined>({
      query: (status) => ({
        url: '/api/invoices',
        params: status ? { status } : undefined,
      }),
      providesTags: ['Invoice'],
    }),
    getInvoice: builder.query<Invoice, string>({
      query: (id) => `/api/invoices/${id}`,
      providesTags: (result, error, id) => [{ type: 'Invoice', id }],
    }),
    createInvoice: builder.mutation<Invoice, CreateInvoiceRequest>({
      query: (data) => ({
        url: '/api/invoices',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Invoice', 'InvoiceStats'],
    }),
    updateInvoice: builder.mutation<Invoice, { id: string; data: UpdateInvoiceRequest }>({
      query: ({ id, data }) => ({
        url: `/api/invoices/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Invoice', 'InvoiceStats'],
    }),
    getStats: builder.query<InvoiceStats, void>({
      query: () => '/api/invoices/stats',
      providesTags: ['InvoiceStats'],
    }),
    deleteInvoice: builder.mutation<void, string>({
      query: (id) => ({
        url: `/api/invoices/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Invoice', 'InvoiceStats'],
    }),
    markAsSent: builder.mutation<Invoice, string>({
      query: (id) => ({
        url: `/api/invoices/${id}/send`,
        method: 'POST',
      }),
      invalidatesTags: ['Invoice', 'InvoiceStats'],
    }),
    markAsPaid: builder.mutation<Invoice, string>({
      query: (id) => ({
        url: `/api/invoices/${id}/mark-paid`,
        method: 'POST',
      }),
      invalidatesTags: ['Invoice', 'InvoiceStats'],
    }),
    generatePdf: builder.mutation<{ pdfUrl: string }, { id: string; lang?: 'en' | 'ar' }>({
      query: ({ id, lang = 'en' }) => ({
        url: `/api/invoices/${id}/pdf`,
        params: { lang },
      }),
    }),
    duplicateInvoice: builder.mutation<Invoice, string>({
      query: (id) => ({
        url: `/api/invoices/${id}/duplicate`,
        method: 'POST',
      }),
      invalidatesTags: ['Invoice', 'InvoiceStats'],
    }),
    validateCompliance: builder.mutation<{ valid: boolean; message: string }, string>({
      query: (id) => ({
        url: `/api/invoices/${id}/validate-compliance`,
        method: 'POST',
      }),
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetInvoicesQuery,
  useGetInvoiceQuery,
  useCreateInvoiceMutation,
  useUpdateInvoiceMutation,
  useGetStatsQuery,
  useDeleteInvoiceMutation,
  useMarkAsSentMutation,
  useMarkAsPaidMutation,
  useGeneratePdfMutation,
  useDuplicateInvoiceMutation,
  useValidateComplianceMutation,
} = invoiceApi;