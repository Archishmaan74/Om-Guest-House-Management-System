export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignUpRequest {
  name: string;
  email: string;
  password: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

export interface UserProfile {
  id: number;
  name: string;
  email: string;
}

export interface UpdateUserProfileRequest {
  name: string;
  email: string;
}

export interface ProfileUpdateResponse {
  profile: UserProfile;
  token: string;
}
