/**
 * View state of the authentication card
 */
export enum AuthView {
  SIGN_IN = 'SIGN_IN',
  SIGN_UP = 'SIGN_UP',
  FORGOT_PASSWORD = 'FORGOT_PASSWORD',
}

/**
 * User data derived from Supabase
 */
export interface UserProfile {
  id: string;
  email?: string;
  fullName?: string;
  createdAt?: string;
  lastSignInAt?: string;
}
