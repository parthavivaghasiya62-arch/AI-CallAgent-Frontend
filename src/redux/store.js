import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from './api';
import authReducer from './auth/slice';
import layoutReducer from './layout/slice';
import sidebarReducer from './sidebar/slice';
import numberReducer from './number/slice';
import companyReducer from './company/slice';
import userReducer from './user/slice';
import settingReducer from './setting/slice';
import campaignReducer from './campaign/slice';
import backgroundVoiceReducer from './background-voice/slice';

export const store = configureStore({
    reducer: {
        [apiSlice.reducerPath]: apiSlice.reducer,
        auth: authReducer,
        company: companyReducer,
        layout: layoutReducer,
        sidebar: sidebarReducer,
        bgVoice: backgroundVoiceReducer,
        number: numberReducer,
        user: userReducer,
        setting: settingReducer,
        campaign: campaignReducer
    },
    middleware: getDefaultMiddleware =>
        getDefaultMiddleware().concat(apiSlice.middleware),
    devTools: true
})