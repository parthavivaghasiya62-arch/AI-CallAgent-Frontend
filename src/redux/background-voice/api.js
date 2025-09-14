import axios from 'axios';
import { apiSlice } from '../api';
import { setBackgroundVoiceState } from './slice';
import config from '../../config';

export const slice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        saveBackgroundVoice: builder.mutation({
            queryFn: async (data, api) => {
                try {
                    const token = api.getState().auth.token // Fetch token from state
                    const result = await axios.post(
                        `${config.API_URL}/setting/background-voice/save`,
                        data,
                        {
                            headers: {
                                Authorization: `Bearer ${token}`,
                            },
                            onUploadProgress: upload => {
                                const uploadProgress = Math.round(
                                    (100 * upload.loaded) / upload.total
                                );
                                // Dispatch progress value to show a progress bar
                                api.dispatch(setBackgroundVoiceState({ uploadProgress: uploadProgress }));
                            },
                        }
                    );

                    // Reset file upload progress to 0 once done
                    api.dispatch(setBackgroundVoiceState({ uploadProgress: 0 }));

                    return { data: result.data };
                } catch (error) {
                    // Reset file upload progress in case of error
                    api.dispatch(setBackgroundVoiceState({ uploadProgress: 0 }));

                    return {
                        error: {
                            status: error.response?.status || 500,
                            data: error.response?.data || 'Error occurred',
                        },
                    };
                }
            },
        }),
        getBackgroundVoice: builder.mutation({
            query: (queryParams) => ({
                url: `/setting/background-voice/get`,
                method: 'GET',
                params: queryParams,
            }),
        }),

        deleteBackgroundVoice: builder.mutation({
            query: (queryParams) => ({
                url: `/setting/background-voice/delete`,
                method: 'DELETE',
                params: queryParams,
            }),
        }),

        listBackgroundVoice: builder.query(
            {
                query: (payload) => {
                    return {
                        url: `/setting/background-voice/list`,
                        method: 'POST',
                        body: { ...payload }
                    }
                }
            }
        )
    })
})

export const {
    useSaveBackgroundVoiceMutation,
    useGetBackgroundVoiceMutation,
    useDeleteBackgroundVoiceMutation,
    useListBackgroundVoiceQuery
} = slice