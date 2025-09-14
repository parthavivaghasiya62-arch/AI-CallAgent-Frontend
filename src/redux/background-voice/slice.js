import { createSlice } from "@reduxjs/toolkit"

const slice = createSlice({
    name: 'bgVoice',
    initialState: { list: [], totalRecord: 0, voice: null, uploadProgress: 0 },
    reducers: {
        setBackgroundVoiceState: (state, action) => {
            const { list, voice, uploadProgress, totalRecords } = action.payload;

            if (list) {
                state.list = list || [];
            };

            if (!isNaN(totalRecords)) {
                state.totalRecord = totalRecords;
            };

            if (action.payload.hasOwnProperty('voice')) {
                state.voice = voice || null;
            }

            if (!isNaN(uploadProgress)) {
                state.uploadProgress = uploadProgress;
            };

        },
        resetBackgroundVoiceState: (state, action) => {
            const { list, voice, uploadProgress } = action.payload;

            if (list) {
                state.list = [];
            };

            if (voice) {
                state.voice = null;
            };

            if (uploadProgress) {
                state.uploadProgress = 0;
            };

        }
    },
})

export const { resetBackgroundVoiceState, setBackgroundVoiceState } = slice.actions;

export default slice.reducer;

export const selectBackgroundVoiceList = (state) => state.bgVoice.list;
export const selectBackgroundVoiceTotalRecords = (state) => state.bgVoice.totalRecord;
export const selectBackgroundVoiceDetails = (state) => state.bgVoice.voice;
export const selectBackgroundVoiceUploadProgress = (state) => state.bgVoice.uploadProgress;