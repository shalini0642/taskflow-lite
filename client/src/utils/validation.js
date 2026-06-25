/**
 * Frontend validation utilities and patterns
 * Inspired by taskcafe's validation patterns
 */

export const VALIDATION_PATTERNS = {
  EMAIL: /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(\.[a-z0-9-]+)*$/i,
  PASSWORD_MIN_LENGTH: 6,
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 100,
  TITLE_MIN_LENGTH: 1,
  TITLE_MAX_LENGTH: 200,
  DESCRIPTION_MAX_LENGTH: 5000,
};

export const TASK_PRIORITIES = ['low', 'medium', 'high', 'urgent'];
export const TASK_STATUSES = ['todo', 'in-progress', 'review', 'done'];

/**
 * Validation error messages
 */
export const VALIDATION_MESSAGES = {
  email: {
    required: 'Email is required',
    invalid: 'Please enter a valid email address',
  },
  password: {
    required: 'Password is required',
    minLength: `Password must be at least ${VALIDATION_PATTERNS.PASSWORD_MIN_LENGTH} characters`,
    weak: 'Password is too weak',
  },
  name: {
    required: 'Name is required',
    minLength: `Name must be at least ${VALIDATION_PATTERNS.NAME_MIN_LENGTH} characters`,
    maxLength: `Name must not exceed ${VALIDATION_PATTERNS.NAME_MAX_LENGTH} characters`,
  },
  title: {
    required: 'Title is required',
    maxLength: `Title must not exceed ${VALIDATION_PATTERNS.TITLE_MAX_LENGTH} characters`,
  },
  description: {
    maxLength: `Description must not exceed ${VALIDATION_PATTERNS.DESCRIPTION_MAX_LENGTH} characters`,
  },
  project: {
    required: 'Project is required',
  },
};

/**
 * Frontend validation functions
 */
export const validateEmail = (email) => {
  if (!email) return VALIDATION_MESSAGES.email.required;
  if (!VALIDATION_PATTERNS.EMAIL.test(email)) {
    return VALIDATION_MESSAGES.email.invalid;
  }
  return null;
};

export const validatePassword = (password) => {
  if (!password) return VALIDATION_MESSAGES.password.required;
  if (password.length < VALIDATION_PATTERNS.PASSWORD_MIN_LENGTH) {
    return VALIDATION_MESSAGES.password.minLength;
  }
  return null;
};

export const validateName = (name) => {
  if (!name) return VALIDATION_MESSAGES.name.required;
  if (name.length < VALIDATION_PATTERNS.NAME_MIN_LENGTH) {
    return VALIDATION_MESSAGES.name.minLength;
  }
  if (name.length > VALIDATION_PATTERNS.NAME_MAX_LENGTH) {
    return VALIDATION_MESSAGES.name.maxLength;
  }
  return null;
};

export const validateTitle = (title) => {
  if (!title || title.trim() === '') return VALIDATION_MESSAGES.title.required;
  if (title.length > VALIDATION_PATTERNS.TITLE_MAX_LENGTH) {
    return VALIDATION_MESSAGES.title.maxLength;
  }
  return null;
};

export const validateDescription = (description) => {
  if (description && description.length > VALIDATION_PATTERNS.DESCRIPTION_MAX_LENGTH) {
    return VALIDATION_MESSAGES.description.maxLength;
  }
  return null;
};

export const validatePriority = (priority) => {
  if (!TASK_PRIORITIES.includes(priority)) {
    return `Priority must be one of: ${TASK_PRIORITIES.join(', ')}`;
  }
  return null;
};

export const validateStatus = (status) => {
  if (!TASK_STATUSES.includes(status)) {
    return `Status must be one of: ${TASK_STATUSES.join(', ')}`;
  }
  return null;
};

/**
 * Validation schema validators
 */
export const VALIDATORS = {
  email: validateEmail,
  password: validatePassword,
  name: validateName,
  title: validateTitle,
  description: validateDescription,
  priority: validatePriority,
  status: validateStatus,
};

/**
 * Validate an object against a validation schema
 */
export const validateForm = (values, schema) => {
  const errors = {};

  for (const [field, validator] of Object.entries(schema)) {
    if (typeof validator === 'function') {
      const error = validator(values[field]);
      if (error) errors[field] = error;
    }
  }

  return errors;
};

/**
 * Check if form has errors
 */
export const hasErrors = (errors) => {
  return Object.values(errors).some((error) => error !== null && error !== undefined);
};
