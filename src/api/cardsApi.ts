import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { ICardsResponse, IPagination } from '../types';

export const cardsApi = createApi({
  reducerPath: 'cardsApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://api-test.rtbpanda.tech/' }),
  endpoints: (builder) => ({
    getCards: builder.query<ICardsResponse, IPagination>({
      query: ({ page, pageSize }) => `list?page=${page}&pageSize=${pageSize}`,
    }),
  }),
});

export const { useGetCardsQuery } = cardsApi;
