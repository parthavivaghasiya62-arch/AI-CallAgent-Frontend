import { createSlice } from "@reduxjs/toolkit"

const slice = createSlice({
    name: 'user',
    initialState: { agentList: [], agentTotalRecord: 0, agentDetail: {} },
    reducers: {
        setAgentState: (state, action) => {
            const { list, totalRecord, agent } = action.payload;

            if (list) {
                state.agentList = list || [];
            };

            if (!isNaN(totalRecord)) {
                state.agentTotalRecord = totalRecord;
            };

            if(agent) {
                state.agentDetail = agent;
            }

        },
    },
})

export const { setAgentState } = slice.actions;

export default slice.reducer;

export const selectAgentList = (state) => state.user.agentList;
export const selectAgentTotalRecords = (state) => state.user.agentTotalRecord;
export const selectAgentDetails = (state) => state.user.agentDetail;