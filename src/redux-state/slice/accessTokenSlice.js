import {createSlice} from '@reduxjs/toolkit';



const tokenSlice = createSlice({
  name: 'accessToken',
  initialState: {
    accessToken: null,
  },
  reducers: {
    setAccessToken: (state, action) => {
      state.accessToken = action.payload;
    }
    },
});

export const { setAccessToken } = tokenSlice.actions;
export default tokenSlice.reducer;