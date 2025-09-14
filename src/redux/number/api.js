import { apiSlice } from '../api';

export const slice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        searchNumber: builder.mutation({
            query: (queryParams) => ({
                url: `/number/search`,
                method: 'GET',
                params: queryParams,
            }),
        }),
        buyNumber: builder.mutation({
            query: (payload) => ({
                url: `/number/buy`,
                method: 'POST',
                body: {...payload},
            }),
        }),
        listNumber: builder.query({
            query: (payload) => ({
                url: `/number/list`,
                method: 'POST',
                body: payload,
            }),
        }),
        availableNumbers: builder.mutation({
            query: (payload) => ({
                url: `/number/available`,
                method: 'GET',
                params: payload
            }),
        }),
    })
})

export const {
    useSearchNumberMutation,
    useBuyNumberMutation,
    useListNumberQuery,
    useAvailableNumbersMutation
} = slice