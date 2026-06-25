/**
 * Frontend error handling utilities
 * Inspired by taskcafe's error patterns
 */

/**
 * Parse error response from API
 */
export const parseApiError = (error) => {
  if (error.response) {
    // Server responded with error status
    const { data, status } = error.response;
    return {
      message: data?.error?.message || 'An error occurred',
      code: data?.error?.code || 'UNKNOWN_ERROR',
      statusCode: status,
      details: data?.error?.details || {},
    };
  }

  if (error.request) {
    // Request was made but no response received
    return {
      message: 'No response from server',
      code: 'NO_RESPONSE',
      statusCode: 0,
      details: {},
    };
  }

  // Error in request setup
  return {
    message: error.message || 'An unknown error occurred',
    code: 'REQUEST_ERROR',
    statusCode: 0,
    details: {},
  };
};

/**
 * Get user-friendly error message
 */
export const getErrorMessage = (error) => {
  const parsedError = parseApiError(error);

  const errorMessages = {
    VALIDATION_ERROR: 'Please check your input and try again',
    UNAUTHENTICATED: 'Please log in to continue',
    FORBIDDEN: 'You do not have permission to perform this action',
    NOT_FOUND: 'The requested resource was not found',
    CONFLICT: 'This operation conflicts with existing data',
    INTERNAL_ERROR: 'An internal server error occurred',
    NO_RESPONSE: 'Unable to connect to the server',
    REQUEST_ERROR: 'An error occurred while processing your request',
  };

  return errorMessages[parsedError.code] || parsedError.message;
};

/**
 * Extract field errors from validation error response
 */
export const getFieldErrors = (error) => {
  const parsedError = parseApiError(error);

  if (parsedError.code === 'VALIDATION_ERROR') {
    return parsedError.details || {};
  }

  return {};
};

/**
 * Handle API error in forms
 */
export const handleFormError = (error, setFieldError) => {
  const fieldErrors = getFieldErrors(error);

  for (const [field, message] of Object.entries(fieldErrors)) {
    setFieldError(field, message);
  }

  const hasFieldErrors = Object.keys(fieldErrors).length > 0;
  if (!hasFieldErrors) {
    // Set a general form error if no specific field errors
    setFieldError('submit', getErrorMessage(error));
  }
};

/**
 * Utility class for error handling
 */
export class ApiErrorHandler {
  static isValidationError(error) {
    return parseApiError(error).code === 'VALIDATION_ERROR';
  }

  static isAuthError(error) {
    const code = parseApiError(error).code;
    return code === 'UNAUTHENTICATED' || code === 'FORBIDDEN';
  }

  static isNotFoundError(error) {
    return parseApiError(error).code === 'NOT_FOUND';
  }

  static isConflictError(error) {
    return parseApiError(error).code === 'CONFLICT';
  }

  static getStatusCode(error) {
    return parseApiError(error).statusCode;
  }
}

/**
 * Generic error boundary error handler
 */
export const handleError = (error, context = '') => {
  console.error(`[ERROR] ${context}:`, error);

  if (error.response?.status === 401 || error.response?.status === 403) {
    // Handle auth errors - redirect to login
    localStorage.removeItem('token');
    window.location.href = '/login';
  }

  return getErrorMessage(error);
};
