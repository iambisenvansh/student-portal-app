import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import client from '../api/client';

// 🔹 async thunk etc.

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: null,
    status: 'idle',
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // tumhara login/signup ka logic yahan
  },
});

// 👉 yeh 2 export zaroor hone chahiye
export const { logout } = authSlice.actions;
export default authSlice.reducer;   // ⚠️ MOST IMPORTANT
