import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Language } from '../../types/pdf.types';

export const pdfApi = createApi({
  reducerPath: 'pdfApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/pdf',
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as any).auth.token;
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Pdf'],
  endpoints: (builder) => ({
    generateInvoicePdf: builder.mutation<Blob, { invoiceId: string; language?: Language }>({
      query: ({ invoiceId, language = Language.EN }) => ({
        url: `/invoice/${invoiceId}`,
        params: { lang: language },
        responseHandler: (response) => response.blob(),
      }),
    }),
    previewInvoicePdf: builder.query<string, { invoiceId: string; language?: Language }>({
      query: ({ invoiceId, language = Language.EN }) => ({
        url: `/invoice/${invoiceId}/preview`,
        params: { lang: language },
      }),
      transformResponse: (response: any, meta) => {
        // Return the URL for preview
        return `/api/pdf/invoice/${invoiceId}/preview?lang=${language}`;
      },
    }),
  }),
});

export const {
  useGenerateInvoicePdfMutation,
  usePreviewInvoicePdfQuery,
} = pdfApi;