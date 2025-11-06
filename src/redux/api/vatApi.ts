import { baseApi } from './baseApi';
import { CreateVatSettingRequest, UpdateVatSettingRequest, VatSetting, Country } from '../../types/vat.types';

export const vatApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getVatSettings: builder.query<VatSetting[], void>({
      query: () => '/api/vat-management',
      providesTags: ['VatSetting'],
    }),
    getVatSettingsByCountry: builder.query<VatSetting[], Country>({
      query: (country) => `/api/vat-management/country/${country}`,
      providesTags: (result, error, country) => [{ type: 'VatSetting', id: `country-${country}` }],
    }),
    getDefaultVatRate: builder.query<{ vatRate: number }, void>({
      query: () => '/api/vat-management/default-rate',
      providesTags: [{ type: 'VatSetting', id: 'default' }],
    }),
    createVatSetting: builder.mutation<VatSetting, CreateVatSettingRequest>({
      query: (data) => ({
        url: '/api/vat-management',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['VatSetting'],
    }),
    updateVatSetting: builder.mutation<VatSetting, { id: string; data: UpdateVatSettingRequest }>({
      query: ({ id, data }) => ({
        url: `/api/vat-management/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['VatSetting'],
    }),
    setDefaultVatSetting: builder.mutation<VatSetting, string>({
      query: (id) => ({
        url: `/api/vat-management/${id}/set-default`,
        method: 'PATCH',
      }),
      invalidatesTags: ['VatSetting'],
    }),
    deleteVatSetting: builder.mutation<void, string>({
      query: (id) => ({
        url: `/api/vat-management/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['VatSetting'],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetVatSettingsQuery,
  useGetVatSettingsByCountryQuery,
  useGetDefaultVatRateQuery,
  useCreateVatSettingMutation,
  useUpdateVatSettingMutation,
  useSetDefaultVatSettingMutation,
  useDeleteVatSettingMutation,
} = vatApi;