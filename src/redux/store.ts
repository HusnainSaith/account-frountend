import { configureStore } from '@reduxjs/toolkit';
import { baseApi } from './api/baseApi';
import authReducer from './slices/auth.slice';
import usersReducer from './slices/users.slice';
import accountingReducer from './slices/accounting.slice';
import backupReducer from './slices/backupSlice';
import rbacReducer from './slices/rbacSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    users: usersReducer,
    accounting: accountingReducer,
    backup: backupReducer,
    rbac: rbacReducer,
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;