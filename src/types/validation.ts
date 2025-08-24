/**
 * Represents a validation error.
 */
export interface ValidationError {
  /** Field name that has validation error */
  field: string;
  /** Error message for the field */
  message: string;
}

/**
 * Represents a collection of validation errors.
 */
export interface ValidationErrors {
  /** Collection of validation errors */
  errors: ValidationError[];
}