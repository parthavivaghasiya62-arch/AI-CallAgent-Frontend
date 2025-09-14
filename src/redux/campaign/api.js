import { apiSlice } from '../api';

export const slice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        createCampaign: builder.mutation({
            query: (payload) => ({
                url: `/campaign/create`,
                method: 'POST',
                body: { ...payload },
            }),
        }),
        listCampaign: builder.query({
            query: (payload) => ({
                url: `/campaign/list`,
                method: 'POST',
                body: payload,
            }),
        }),
        getCampaign: builder.mutation({
            query: (payload) => ({
                url: `/campaign/get`,
                method: 'GET',
                params: payload,
            }),
        }),
    })
})

export const {
    useCreateCampaignMutation,
    useListCampaignQuery,
    useGetCampaignMutation
} = slice