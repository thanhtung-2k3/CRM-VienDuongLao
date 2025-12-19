import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import { authModel } from '../../../models/auth.model';
import type { responseOAuth } from '../../../models/auth.model';

export const authSlice = createSlice({
  name: 'auth',
  initialState: { user: authModel.me, token: '' },
  reducers: {
    auth: (state, action: PayloadAction<{ user: responseOAuth; token: string }>) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
    },
    logout: (state) => {
      localStorage.removeItem("accessToken")
      state.user = authModel.me;
      state.token = '';
    },
  },
});

export const { auth, logout } = authSlice.actions;
export default authSlice.reducer;
