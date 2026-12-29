import baseApi from "./baseApi";
import type {
  ApiResponse,
  LoginRequest,
  LoginResponse,
  SignUpRequest,
  UserProfile,
  UpdateUserProfileRequest,
  ProfileUpdateResponse,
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
  useGetMyProfileQuery,
  useUpdateMyProfileMutation,
} = authApi;
