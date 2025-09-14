import { createSlice } from "@reduxjs/toolkit"

const slice = createSlice({
    name: 'number',
    initialState: { list: [], totalRecord: 0 },
    reducers: {
        setNumberState: (state, action) => {
            const { list, totalRecord, } = action.payload;

            if (list) {
                state.list = list || [];
            };

            if (!isNaN(totalRecord)) {
                state.totalRecord = totalRecords;
            };
        },
    },
})

export const { setNumberState } = slice.actions;

export default slice.reducer;

export const selectNumberList = (state) => state.number.list;
export const selectNumberTotalRecords = (state) => state.number.totalRecord;