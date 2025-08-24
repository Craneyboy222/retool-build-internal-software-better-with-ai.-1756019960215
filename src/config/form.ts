/* Form configuration */

export const FORM_CONFIG = {
  validation: {
    emailRegex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, // Basic email validation regex
    passwordMinLength: 8, // Minimum password length
    maxFieldLength: 255 // Maximum length for text fields
  },
  submission: {
    retryAttempts: 3, // Number of retry attempts for form submissions
    timeout: 5000 // Timeout for form submissions in milliseconds
  }
};