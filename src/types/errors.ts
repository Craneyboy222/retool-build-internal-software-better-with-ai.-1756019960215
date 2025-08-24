/**
 * Represents a standard error structure.
 */
export interface StandardError {
  /** Error message */
  message: string;
  /** Optional error code */
  code?: string;
  /** Optional details about the error */
  details?: any;
}

/**
 * Represents an API error response.
 */
export interface ApiError {
  /** HTTP status code of the error */
  statusCode: HttpStatusCode;
  /** Error message */
  message: string;
  /** Optional error details */
  details?: any;
}