/**
 * Represents a standard API response.
 */
export interface ApiResponse<T> {
  /** Indicates if the request was successful */
  success: boolean;
  /** Data returned from the API */
  data?: T;
  /** Error message if the request was not successful */
  error?: string;
}

/**
 * Standard HTTP error codes
 */
export enum HttpStatusCode {
  OK = 200,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  INTERNAL_SERVER_ERROR = 500
}