import { apiSlice } from '../api';

export const slice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        listCompany: builder.query({
            query: (payload) => ({
                url: `/company/list`,
                method: 'POST',
                body: payload,
            }),
        }),
        getCompany: builder.mutation({
            query: (payload) => ({
                url: `/company/get`,
                method: 'GET',
                params: payload,
            }),
        }),
        saveCompany: builder.mutation({
            query: (payload) => ({
                url: `/company/save`,
                method: 'POST',
                body: payload,
            }),
        }),
    })
})

export const {
    useListCompanyQuery,
    useGetCompanyMutation,
    useSaveCompanyMutation
} = slice