import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../api';
import * as jwt_decode from 'jwt-decode';

const login = createAsyncThunk('auth/login', async({username,password}) => {
  const res = await API.post('/token/', { username, password });
  return res.data;
});

const authSlice = createSlice({
  name: 'auth',
  initialState: { access: null, user: null, status: 'idle' },
  reducers: { logout: state => { state.access = null; state.user = null; } },
  extraReducers: builder => builder
    .addCase(login.fulfilled, (state, action) => {
      state.access = action.payload.access;
      state.user = jwt_decode(action.payload.access);
      state.status = 'succeeded';
    })
    .addCase(login.pending, state => { state.status = 'loading'; })
    .addCase(login.rejected, state => { state.status = 'failed'; }),
});

export { login };
export const { logout } = authSlice.actions;
export default authSlice.reducer;
