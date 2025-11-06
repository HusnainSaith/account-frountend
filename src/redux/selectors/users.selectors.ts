import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../store';

const selectUsersState = (state: RootState) => state.users;

export const selectUsers = createSelector(
  [selectUsersState],
  (users) => users.users
);

export const selectCurrentUser = createSelector(
  [selectUsersState],
  (users) => users.currentUser
);

export const selectUsersLoading = createSelector(
  [selectUsersState],
  (users) => users.loading
);

export const selectUsersError = createSelector(
  [selectUsersState],
  (users) => users.error
);

export const selectUsersByRole = createSelector(
  [selectUsers, (state, role: string) => role],
  (users, role) => users.filter(user => user.role === role)
);

export const selectActiveUsers = createSelector(
  [selectUsers],
  (users) => users.filter(user => user.isActive)
);

export const selectUserById = createSelector(
  [selectUsers, (state, id: string) => id],
  (users, id) => users.find(user => user.id === id)
);