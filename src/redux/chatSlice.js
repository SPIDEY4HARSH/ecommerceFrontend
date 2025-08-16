import { createSlice } from '@reduxjs/toolkit';

const chatSlice = createSlice({
  name: 'chat',
  initialState: { sessionId: Date.now().toString(), messages: [] },
  reducers: {
    addMessage: (state, { payload }) => {
      state.messages.push(payload);
    },
    reset: state => {
      state.messages = [];
      state.sessionId = Date.now().toString();
    }
  }
});

export const { addMessage, reset } = chatSlice.actions;
export default chatSlice.reducer;
