import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Product } from '../../types/shopify';
import { API_CONFIG } from '../../config/apiConfig';

export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: API_CONFIG.BASE_URL,
    timeout: API_CONFIG.TIMEOUT,
  }),
  tagTypes: ['Products'],
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      query: () => API_CONFIG.PRODUCTS_PATH,
      providesTags: ['Products'],
      keepUnusedDataFor: API_CONFIG.CACHE_TTL,
    }),
  }),
});

export const { useGetProductsQuery } = productsApi;

