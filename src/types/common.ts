/**
 * Represents a paginated request.
 */
export interface PaginatedRequest {
  /** Page number to retrieve */
  page: number;
  /** Number of items per page */
  limit: number;
}

/**
 * Represents a paginated response.
 */
export interface PaginatedResponse<T> {
  /** Array of items */
  items: T[];
  /** Total number of items available */
  total: number;
  /** Current page number */
  page: number;
  /** Number of items per page */
  limit: number;
}