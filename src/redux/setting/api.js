import { apiSlice } from '../api';

export const slice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        get11LabsVoices: builder.mutation({
            query: () => ({
                url: `/setting/voices/11-labs`,
                method: 'GET'
            }),
        }),
        getFields: builder.mutation({
            query: () => ({
                url: `/setting/fields`,
                method: 'GET'
            }),
        }),
    })
})

export const {
    useGet11LabsVoicesMutation,
    useGetFieldsMutation
} = slice