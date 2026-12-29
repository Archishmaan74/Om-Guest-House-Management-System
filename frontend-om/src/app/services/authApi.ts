import baseApi from "./baseApi";
import type {
  ApiResponse,
  LoginRequest,
  LoginResponse,
  SignUpRequest,
  UserProfile,
  UpdateUserProfileRequest,
  ProfileUpdateResponse,
  ForgotPasswordRequest,
  ResetPasswordRequest,
} from "../../types/auth";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<ApiResponse<LoginResponse>, LoginRequest>({
      query: (loginData) => ({
        url: "/auth/login",
        method: "POST",
        body: loginData,
      }),
    }),

    signUp: builder.mutation<ApiResponse<void>, SignUpRequest>({
      query: (signUpData) => ({
        url: "/auth/register",
        method: "POST",
        body: signUpData,
      }),
    }),

    forgotPassword: builder.mutation<ApiResponse<void>, ForgotPasswordRequest>({
      query: (forgotPasswordData) => ({
        url: "/auth/forgot-password",
        method: "POST",
        body: forgotPasswordData,
      }),
    }),

    resetPassword: builder.mutation<ApiResponse<void>, ResetPasswordRequest>({
      query: (resetPasswordData) => ({
        url: "/auth/reset-password",
        method: "POST",
        body: resetPasswordData,
      }),
    }),

    getMyProfile: builder.query<ApiResponse<UserProfile>, void>({
      query: () => ({
        url: "/users/me",
        method: "GET",
      }),
      providesTags: ["Profile"],
    }),

    updateMyProfile: builder.mutation<
      ApiResponse<ProfileUpdateResponse>,
      UpdateUserProfileRequest
    >({
      query: (profileData) => ({
        url: "/users/me",
        method: "PUT",
        body: profileData,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useSignUpMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useGetMyProfileQuery,
  useUpdateMyProfileMutation,
} = authApi;
