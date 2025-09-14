import { createSlice } from "@reduxjs/toolkit"
import { useNavigate } from "react-router-dom";

const authSlice = createSlice({
    name: 'auth',
    initialState: { user: null, token: null, logout: false, permissions: [] },
    reducers: {
        setCredentials: (state, action) => {
            const { user, accessToken } = action.payload
            state.user = user;
            state.token = accessToken;
            state.logout = false;
            state.permissions = user?.role?.accesses || []
        },
        logOut: (state, action) => {
            state.user = null;
            state.token = null;
            state.logout = true;
            state.permissions = []
        }
    },
})

export const { setCredentials, logOut } = authSlice.actions;

export default authSlice.reducer;

export const selectCurrentUser = (state) => state.auth.user;
export const selectCurrentToken = (state) => state.auth.token;
export const selectLogout = (state) => state.auth.logout;
export const selectPermissions = (state) => state.auth.permissions;