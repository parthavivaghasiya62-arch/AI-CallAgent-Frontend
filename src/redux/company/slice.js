import { createSlice } from "@reduxjs/toolkit"

const slice = createSlice({
    name: 'company',
    initialState: { list: [], totalRecord: 0 },
    reducers: {
        setCompanyState: (state, action) => {
            const { list, totalRecord, } = action.payload;

            if (list) {
                state.list = list || [];
            };

            if (!isNaN(totalRecord)) {
                state.totalRecord = totalRecord;
            };
        },
    },
})

export const { setCompanyState } = slice.actions;

export default slice.reducer;

export const selectCompanyList = (state) => state.company.list;
export const selectCompanyTotalRecords = (state) => state.company.totalRecord;