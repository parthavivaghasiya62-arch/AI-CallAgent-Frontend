import { apiSlice } from '../api';

export const authApiSlice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        login: builder.mutation(
            {
                query: credentials => ({
                    url: '/auth/login',
                    method: 'POST',
                    body: { ...credentials }
                }),
            }
        ),
        refresh: builder.mutation({
            query: () => ({
                url: `/auth/refresh`,
                type: 'GET',
            }),
            extraOptions: {
                customRefresh: true
            }
        }),
        logout: builder.mutation(
            {
                query: () => ({
                    url: `/auth/logout`,
                    method: 'GET',
                })
            }
        )
    })
})

export const {
    useLoginMutation,
    useRefreshMutation,
    useLogoutMutation
} = authApiSlice