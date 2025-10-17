export interface User {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  role: 'admin' | 'user' | 'viewer';
  organization_id?: string;
  created_at: string;
  updated_at: string;
  last_login?: string;
  is_verified: boolean;
}

export interface AuthResponse {
  user: User;
  token: string;
  refresh_token: string;
}

export interface SignInInput {
  email: string;
  password: string;
}

export interface SignUpInput {
  email: string;
  password: string;
  full_name: string;
  organization_name?: string;
}

export interface PasswordResetInput {
  email: string;
}

export interface PasswordUpdateInput {
  token: string;
  password: string;
}

export interface EmailVerificationInput {
  token: string;
}