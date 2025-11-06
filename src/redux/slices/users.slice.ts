import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UsersState, User } from '../types/users.types';
import { usersApi } from '../api/users.api';

const initialState: UsersState = {
  users: [],
  currentUser: null,
  loading: false,
  error: null,
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setCurrentUser: (state, action: PayloadAction<User>) => {
      state.currentUser = action.payload;
    },
    clearCurrentUser: (state) => {
      state.currentUser = null;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(usersApi.endpoints.getUsers.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(usersApi.endpoints.getUsers.matchFulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addMatcher(usersApi.endpoints.getUsers.matchRejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch users';
      })
      .addMatcher(usersApi.endpoints.createUser.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(usersApi.endpoints.createUser.matchFulfilled, (state) => {
        state.loading = false;
      })
      .addMatcher(usersApi.endpoints.createUser.matchRejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to create user';
      });
  },
});

export const { setCurrentUser, clearCurrentUser, setError, clearError } = usersSlice.actions;
export default usersSlice.reducer;