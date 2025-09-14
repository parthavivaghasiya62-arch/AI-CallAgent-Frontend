import { createSlice } from "@reduxjs/toolkit"

const slice = createSlice({
    name: 'campaign',
    initialState: { list: [], totalRecord: 0 },
    reducers: {
        setCampaignState: (state, action) => {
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

export const { setCampaignState } = slice.actions;

export default slice.reducer;

export const selectCampaignList = (state) => state.campaign.list;
export const selectCampaignTotalRecords = (state) => state.campaign.totalRecord;