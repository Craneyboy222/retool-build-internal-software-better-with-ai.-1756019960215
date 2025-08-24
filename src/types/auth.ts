/**
 * Represents the payload for JWT authentication.
 */
export interface JWTPayload {
  /** Unique identifier for the user */
  userId: string;
  /** Role of the user */
  role: UserRole;
  /** Expiry of the token in epoch time */
  exp: number;
}

/**
 * Represents authentication response.
 */
export interface AuthResponse {
  /** JWT token */
  token: string;
  /** Refresh token */
  refreshToken: string;
}