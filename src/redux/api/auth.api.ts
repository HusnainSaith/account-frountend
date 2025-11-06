import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {
  AuthResponse,
  AuthTokens,
  RegisterRequest,
  LoginRequest,
  RefreshTokenRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  VerifyEmailRequest,
  User,
} from "../types/auth.types";
import { cookies } from '@/utils/cookies';

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
 
    baseUrl: `${process.env.NEXT_PUBLIC_API_URL}`,
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as any).auth.tokens?.access_token || cookies.getAccessToken();
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  tagTypes: ["Auth"],
  endpoints: (builder) => ({
    register: builder.mutation<AuthResponse, RegisterRequest>({
      query: (data) => ({
        url: "/api/auth/register",
        method: "POST",
        body: data,
      }),
    }),
    login: builder.mutation<AuthResponse, LoginRequest>({
      query: (data) => ({
        url: "/api/auth/login",
        method: "POST",
        body: data,
      }),
    }),
    logout: builder.mutation<{ message: string }, { refreshToken?: string }>({
      query: (data) => ({
        url: "/api/auth/logout",
        method: "POST",
        body: data,
      }),
    }),
    refresh: builder.mutation<AuthTokens, RefreshTokenRequest>({
      query: (data) => ({
        url: "/api/auth/refresh",
        method: "POST",
        body: data,
      }),
    }),
    forgotPassword: builder.mutation<
      { message: string; resetToken: string; expiresAt: string },
      ForgotPasswordRequest
    >({
      query: (data) => ({
        url: "/api/auth/forgot-password",
        method: "POST",
        body: data,
      }),
    }),
    resetPassword: builder.mutation<{ message: string }, ResetPasswordRequest>({
      query: (data) => ({
        url: "/api/auth/reset-password",
        method: "POST",
        body: data,
      }),
    }),
    verifyEmail: builder.mutation<{ message: string }, VerifyEmailRequest>({
      query: (data) => ({
        url: "/api/auth/verify-email",
        method: "POST",
        body: data,
      }),
    }),
    getProfile: builder.query<User, void>({
      query: () => "/api/auth/profile",
      providesTags: ["Auth"],
    }),
    getMe: builder.query<User, void>({
      query: () => "/api/auth/me",
      providesTags: ["Auth"],
    }),
  }),
});

export const {
  useRegisterMutation,
  useLoginMutation,
  useLogoutMutation,
  useRefreshMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useVerifyEmailMutation,
  useGetProfileQuery,
  useGetMeQuery,
} = authApi;
