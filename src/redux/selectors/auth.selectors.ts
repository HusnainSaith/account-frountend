import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../store';

const selectAuthState = (state: RootState) => state.auth;

export const selectUser = createSelector(
  [selectAuthState],
  (auth) => auth.user
);

export const selectTokens = createSelector(
  [selectAuthState],
  (auth) => auth.tokens
);

export const selectIsAuthenticated = createSelector(
  [selectAuthState],
  (auth) => auth.isAuthenticated
);

export const selectAuthLoading = createSelector(
  [selectAuthState],
  (auth) => auth.loading
);

export const selectAuthError = createSelector(
  [selectAuthState],
  (auth) => auth.error
);

export const selectAccessToken = createSelector(
  [selectTokens],
  (tokens) => tokens?.access_token
);

export const selectRefreshToken = createSelector(
  [selectTokens],
  (tokens) => tokens?.refresh_token
);

export const selectUserRole = createSelector(
  [selectUser],
  (user) => user?.role
);

export const selectUserCompany = createSelector(
  [selectUser],
  (user) => user?.company
);

export const selectUserFullName = createSelector(
  [selectUser],
  (user) => user ? `${user.firstName} ${user.lastName}` : null
);