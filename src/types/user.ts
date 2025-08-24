/**
 * Represents a user in the system.
 */
export interface User {
  /** Unique identifier for the user */
  id: string;
  /** Name of the user */
  name: string;
  /** Email address of the user */
  email: string;
  /** Role of the user */
  role: UserRole;
}

/**
 * Enum for user roles
 */
export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER',
  GUEST = 'GUEST'
}