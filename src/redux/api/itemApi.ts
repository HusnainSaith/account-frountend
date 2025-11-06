import { baseApi } from './baseApi';
import { CreateItemRequest, UpdateItemRequest, Item } from '../../types/item.types';

export const itemApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getItems: builder.query<Item[], void>({
      query: () => '/api/items',
      providesTags: ['Item'],
    }),
    getItem: builder.query<Item, string>({
      query: (id) => `/api/items/${id}`,
      providesTags: (result, error, id) => [{ type: 'Item', id }],
    }),
    createItem: builder.mutation<Item, CreateItemRequest>({
      query: (data) => ({
        url: '/api/items',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Item', 'Category'],
    }),
    updateItem: builder.mutation<Item, { id: string; data: UpdateItemRequest }>({
      query: ({ id, data }) => ({
        url: `/api/items/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Item', id }, 'Item', 'Category'],
    }),
    deleteItem: builder.mutation<void, string>({
      query: (id) => ({
        url: `/api/items/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Item'],
    }),
    getCategories: builder.query<string[], void>({
      query: () => '/api/items/categories',
      providesTags: ['Category'],
    }),
    aiSuggest: builder.mutation<{ suggestions: string[] }, string>({
      query: (query) => ({
        url: '/api/items/ai-suggest',
        method: 'POST',
        body: { query },
      }),
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetItemsQuery,
  useGetItemQuery,
  useCreateItemMutation,
  useUpdateItemMutation,
  useDeleteItemMutation,
  useGetCategoriesQuery,
  useAiSuggestMutation,
} = itemApi;