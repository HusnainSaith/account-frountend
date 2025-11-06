import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AuthState, User, AuthTokens } from '../types/auth.types';
import { authApi } from '../api/auth.api';
import { cookies } from '@/utils/cookies';

const initialState: AuthState = {
  user: null,
  tokens: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<{ user: User; tokens: AuthTokens }>) => {
      state.user = action.payload.user;
      state.tokens = action.payload.tokens;
      state.isAuthenticated = true;
      state.error = null;
      // Save tokens to cookies
      cookies.setAuthTokens(action.payload.tokens.access_token, action.payload.tokens.refresh_token);
    },
    setTokens: (state, action: PayloadAction<AuthTokens>) => {
      state.tokens = action.payload;
      // Save tokens to cookies
      cookies.setAuthTokens(action.payload.access_token, action.payload.refresh_token);
    },
    clearCredentials: (state) => {
      state.user = null;
      state.tokens = null;
      state.isAuthenticated = false;
      state.error = null;
      // Clear tokens from cookies
      cookies.clearAuthTokens();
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
      .addMatcher(authApi.endpoints.register.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(authApi.endpoints.register.matchFulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.tokens = {
          access_token: action.payload.access_token,
          refresh_token: action.payload.refresh_token,
        };
        state.isAuthenticated = true;
        // Save tokens to cookies
        cookies.setAuthTokens(action.payload.access_token, action.payload.refresh_token);
      })
      .addMatcher(authApi.endpoints.register.matchRejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Registration failed';
      })
      .addMatcher(authApi.endpoints.login.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(authApi.endpoints.login.matchFulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.tokens = {
          access_token: action.payload.access_token,
          refresh_token: action.payload.refresh_token,
        };
        state.isAuthenticated = true;
        // Save tokens to cookies
        cookies.setAuthTokens(action.payload.access_token, action.payload.refresh_token);
      })
      .addMatcher(authApi.endpoints.login.matchRejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Login failed';
      })
      .addMatcher(authApi.endpoints.logout.matchFulfilled, (state) => {
        state.user = null;
        state.tokens = null;
        state.isAuthenticated = false;
        state.error = null;
        // Clear tokens from cookies
        cookies.clearAuthTokens();
      })
      .addMatcher(authApi.endpoints.refresh.matchFulfilled, (state, action) => {
        state.tokens = action.payload;
        // Save new tokens to cookies
        cookies.setAuthTokens(action.payload.access_token, action.payload.refresh_token);
      });
  },
});

export const { setCredentials, setTokens, clearCredentials, setError, clearError } = authSlice.actions;
export default authSlice.reducer;