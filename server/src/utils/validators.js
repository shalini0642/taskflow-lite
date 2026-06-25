/**
 * Validation utilities inspired by taskcafe patterns
 */

const PATTERNS = {
  EMAIL: /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(\.[a-z0-9-]+)*$/i,
  PASSWORD_MIN_LENGTH: 6,
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 100,
  TITLE_MIN_LENGTH: 1,
  TITLE_MAX_LENGTH: 200,
  DESCRIPTION_MAX_LENGTH: 5000,
  VALID_PRIORITIES: ['low', 'medium', 'high', 'urgent'],
  VALID_STATUSES: ['todo', 'in-progress', 'review', 'done'],
};

/**
 * Validators object with all validation functions
 */
const validators = {
  /**
   * Validate email format
   */
  email: (email) => {
    if (!email) return 'Email is required';
    if (!PATTERNS.EMAIL.test(email)) return 'Invalid email format';
    return null;
  },

  /**
   * Validate password strength
   */
  password: (password) => {
    if (!password) return 'Password is required';
    if (password.length < PATTERNS.PASSWORD_MIN_LENGTH) {
      return `Password must be at least ${PATTERNS.PASSWORD_MIN_LENGTH} characters`;
    }
    return null;
  },

  /**
   * Validate name/username
   */
  name: (name) => {
    if (!name) return 'Name is required';
    if (name.length < PATTERNS.NAME_MIN_LENGTH) {
      return `Name must be at least ${PATTERNS.NAME_MIN_LENGTH} characters`;
    }
    if (name.length > PATTERNS.NAME_MAX_LENGTH) {
      return `Name must not exceed ${PATTERNS.NAME_MAX_LENGTH} characters`;
    }
    return null;
  },

  /**
   * Validate task title
   */
  taskTitle: (title) => {
    if (!title || title.trim() === '') return 'Task title is required';
    if (title.length > PATTERNS.TITLE_MAX_LENGTH) {
      return `Title must not exceed ${PATTERNS.TITLE_MAX_LENGTH} characters`;
    }
    return null;
  },

  /**
   * Validate project title
   */
  projectTitle: (title) => {
    if (!title || title.trim() === '') return 'Project title is required';
    if (title.length > PATTERNS.TITLE_MAX_LENGTH) {
      return `Title must not exceed ${PATTERNS.TITLE_MAX_LENGTH} characters`;
    }
    return null;
  },

  /**
   * Validate description
   */
  description: (description) => {
    if (description && description.length > PATTERNS.DESCRIPTION_MAX_LENGTH) {
      return `Description must not exceed ${PATTERNS.DESCRIPTION_MAX_LENGTH} characters`;
    }
    return null;
  },

  /**
   * Validate task priority
   */
  priority: (priority) => {
    if (!PATTERNS.VALID_PRIORITIES.includes(priority)) {
      return `Priority must be one of: ${PATTERNS.VALID_PRIORITIES.join(', ')}`;
    }
    return null;
  },

  /**
   * Validate task status
   */
  status: (status) => {
    if (!PATTERNS.VALID_STATUSES.includes(status)) {
      return `Status must be one of: ${PATTERNS.VALID_STATUSES.join(', ')}`;
    }
    return null;
  },

  /**
   * Validate due date
   */
  dueDate: (date) => {
    if (!date) return null;
    const dateObj = new Date(date);
    if (isNaN(dateObj.getTime())) return 'Invalid date format';
    return null;
  },
};

/**
 * Validate an object against a schema
 * @param {Object} data - Data to validate
 * @param {Object} schema - Validation schema { fieldName: validatorFunction | [validatorFunctions] }
 * @returns {Object} - { isValid: boolean, errors: { fieldName: errorMessage } }
 */
const validate = (data, schema) => {
  const errors = {};

  for (const [field, validator] of Object.entries(schema)) {
    const validators_array = Array.isArray(validator) ? validator : [validator];
    
    for (const validatorFn of validators_array) {
      const error = validatorFn(data[field]);
      if (error) {
        errors[field] = error;
        break; // Stop at first error for this field
      }
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

module.exports = {
  PATTERNS,
  validators,
  validate,
};
