import { baseApi } from './baseApi';
import { CreatePaymentRequest, UpdatePaymentRequest, Payment } from '../../types/payment.types';

export const paymentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPayments: builder.query<Payment[], void>({
      query: () => '/api/payments',
      providesTags: ['Payment'],
    }),
    getPayment: builder.query<Payment, string>({
      query: (id) => `/api/payments/${id}`,
      providesTags: (result, error, id) => [{ type: 'Payment', id }],
    }),
    getPaymentsByInvoice: builder.query<Payment[], string>({
      query: (invoiceId) => `/api/payments/invoice/${invoiceId}`,
      providesTags: (result, error, invoiceId) => [{ type: 'Payment', id: `invoice-${invoiceId}` }],
    }),
    createPayment: builder.mutation<Payment, CreatePaymentRequest>({
      query: (data) => ({
        url: '/api/payments',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Payment'],
    }),
    updatePayment: builder.mutation<Payment, { id: string; data: UpdatePaymentRequest }>({
      query: ({ id, data }) => ({
        url: `/api/payments/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Payment', id }, 'Payment'],
    }),
    deletePayment: builder.mutation<void, string>({
      query: (id) => ({
        url: `/api/payments/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Payment'],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetPaymentsQuery,
  useGetPaymentQuery,
  useGetPaymentsByInvoiceQuery,
  useCreatePaymentMutation,
  useUpdatePaymentMutation,
  useDeletePaymentMutation,
} = paymentApi;