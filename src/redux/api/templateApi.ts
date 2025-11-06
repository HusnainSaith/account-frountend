import { baseApi } from './baseApi';
import { CreateTemplateRequest, InvoiceTemplate, Language, Country, TemplateType } from '../../types/template.types';

export const templateApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getTemplates: builder.query<InvoiceTemplate[], void>({
      query: () => '/api/invoice-templates',
      providesTags: ['Template'],
    }),
    getDefaultTemplate: builder.query<InvoiceTemplate, { language?: Language; country: Country }>({
      query: ({ language = Language.EN, country }) => ({
        url: '/api/invoice-templates/default',
        params: { language, country },
      }),
      providesTags: [{ type: 'Template', id: 'default' }],
    }),
    getTemplatesByType: builder.query<InvoiceTemplate[], { type: TemplateType; language?: Language }>({
      query: ({ type, language = Language.EN }) => ({
        url: `/api/invoice-templates/type/${type}`,
        params: { language },
      }),
      providesTags: (result, error, { type }) => [{ type: 'Template', id: `type-${type}` }],
    }),
    createTemplate: builder.mutation<InvoiceTemplate, CreateTemplateRequest>({
      query: (data) => ({
        url: '/api/invoice-templates',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Template'],
    }),
    setDefaultTemplate: builder.mutation<InvoiceTemplate, string>({
      query: (id) => ({
        url: `/api/invoice-templates/${id}/set-default`,
        method: 'PATCH',
      }),
      invalidatesTags: ['Template'],
    }),
    initializeSystemTemplates: builder.mutation<void, void>({
      query: () => ({
        url: '/api/invoice-templates/initialize-system',
        method: 'POST',
      }),
      invalidatesTags: ['Template'],
    }),
    renderTemplate: builder.mutation<{ html: string }, { id: string; invoiceData: any }>({
      query: ({ id, invoiceData }) => ({
        url: `/api/invoice-templates/${id}/render`,
        method: 'POST',
        body: invoiceData,
      }),
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetTemplatesQuery,
  useGetDefaultTemplateQuery,
  useGetTemplatesByTypeQuery,
  useCreateTemplateMutation,
  useSetDefaultTemplateMutation,
  useInitializeSystemTemplatesMutation,
  useRenderTemplateMutation,
} = templateApi;