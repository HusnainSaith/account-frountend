import { baseApi } from './baseApi';
import { UpdateCompanyRequest, UpdateSettingsRequest, Company, CompanySettings } from '../../types/company.types';

export const companyApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCurrentCompany: builder.query<Company, void>({
      query: () => '/api/companies/current',
      providesTags: ['Company'],
    }),
    updateCurrentCompany: builder.mutation<Company, UpdateCompanyRequest>({
      query: (data) => ({
        url: '/api/companies/current',
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Company'],
    }),
    getSettings: builder.query<CompanySettings, void>({
      query: () => '/api/companies/settings',
      providesTags: ['CompanySettings'],
    }),
    updateSettings: builder.mutation<CompanySettings, UpdateSettingsRequest>({
      query: (data) => ({
        url: '/api/companies/settings',
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['CompanySettings'],
    }),
    uploadLogo: builder.mutation<{ logoUrl: string }, FormData>({
      query: (formData) => ({
        url: '/api/companies/logo',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['Company'],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetCurrentCompanyQuery,
  useUpdateCurrentCompanyMutation,
  useGetSettingsQuery,
  useUpdateSettingsMutation,
  useUploadLogoMutation,
} = companyApi;