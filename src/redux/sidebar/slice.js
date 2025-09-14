// redux/slice/menuSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    activeMenuItem: null,
};

const menuSlice = createSlice({
    name: 'sidebar',
    initialState,
    reducers: {
        setActiveMenuItem: (state, action) => {
            state.activeMenuItem = action.payload;
        },
    },
});

export const { setActiveMenuItem } = menuSlice.actions;

export const selectActiveMenuItem = (state) => state.sidebar.activeMenuItem;

export default menuSlice.reducer;
