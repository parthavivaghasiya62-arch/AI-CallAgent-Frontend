import { apiSlice } from '../api';

export const slice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        listAgent: builder.query({
            query: (payload) => ({
                url: `/user/agent/list`,
                method: 'POST',
                body: payload,
            }),
        }),
        getAgent: builder.mutation({
            query: (payload) => ({
                url: `/user/agent/get`,
                method: 'GET',
                params: payload,
            }),
        }),
        saveAgent: builder.mutation({
            query: (payload) => ({
                url: `/user/agent/save`,
                method: 'POST',
                body: payload,
            }),
        }),
        getAllAgent: builder.mutation({
            query: () => ({
                url: `/user/agent/list-all`,
                method: 'GET',
            }),
        }),
    })
})

export const {
    useGetAgentMutation,
    useListAgentQuery,
    useSaveAgentMutation,
    useGetAllAgentMutation
} = slice