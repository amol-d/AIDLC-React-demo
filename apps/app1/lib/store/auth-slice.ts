import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from '@reduxjs/toolkit';
import type { User } from '@aidlc/domain';
import { api } from './api';
import type { ThunkExtra } from './thunk-extra';

interface AuthState {
  user: User | null;
}

const initialState: AuthState = { user: null };

/** Clear the session (repository + RTK Query cache), then reset state. */
export const logout = createAsyncThunk<void, void, { extra: ThunkExtra }>(
  'auth/logout',
  async (_arg, { extra, dispatch }) => {
    await extra.container.useCases.logout.execute();
    dispatch(api.util.resetApiState());
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
    },
    clearUser: (state) => {
      state.user = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(logout.fulfilled, (state) => {
      state.user = null;
    });
  },
});

export const { setUser, clearUser } = authSlice.actions;
export default authSlice.reducer;
