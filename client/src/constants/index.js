/**
 * Frontend Constants
 * Centralized configuration following taskcafe patterns
 */

// API Configuration
export const API_CONFIG = {
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3,
};

// Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  DASHBOARD: '/dashboard',
  PROJECTS: '/projects',
  PROJECT_DETAILS: '/projects/:id',
  MY_TASKS: '/my-tasks',
};

// Task Configuration
export const TASK_CONFIG = {
  PRIORITIES: ['low', 'medium', 'high', 'urgent'],
  STATUSES: ['todo', 'in-progress', 'review', 'done'],
  PRIORITY_COLORS: {
    low: '#4CAF50',
    medium: '#FF9800',
    high: '#F44336',
    urgent: '#9C27B0',
  },
  STATUS_COLORS: {
    todo: '#9E9E9E',
    'in-progress': '#2196F3',
    review: '#FF9800',
    done: '#4CAF50',
  },
};

// Polling intervals
export const POLLING = {
  PROJECTS: 30000,       // 30 seconds
  TASKS: 20000,           // 20 seconds
  DASHBOARD: 45000,       // 45 seconds
  MY_TASKS: 25000,        // 25 seconds
};

// Local storage keys
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  FILTERS: 'filters',
  PREFERENCES: 'preferences',
  THEME: 'theme',
};

// Error codes
export const ERROR_CODES = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  UNAUTHENTICATED: 'UNAUTHENTICATED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  CONFLICT: 'CONFLICT',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  NO_RESPONSE: 'NO_RESPONSE',
};

// UI Constants
export const UI_CONFIG = {
  SIDEBAR_WIDTH: '250px',
  NAVBAR_HEIGHT: '60px',
  MODAL_ANIMATION_DURATION: 300,
  TOAST_DURATION: 3000,
  DEBOUNCE_DELAY: 500,
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
};

// Time constants
export const TIME_CONFIG = {
  DEBOUNCE: 500,
  THROTTLE: 1000,
  ANIMATION: 300,
};

// Sort options
export const SORT_OPTIONS = {
  BY_CREATED: 'created',
  BY_UPDATED: 'updated',
  BY_DUE_DATE: 'dueDate',
  BY_PRIORITY: 'priority',
  BY_TITLE: 'title',
};

// Filter options
export const FILTER_OPTIONS = {
  ALL: 'all',
  ASSIGNED_TO_ME: 'assignedToMe',
  CREATED_BY_ME: 'createdByMe',
  COMPLETED: 'completed',
  PENDING: 'pending',
};

// Notification types
export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info',
};

// Default values
export const DEFAULTS = {
  TASK_PRIORITY: 'medium',
  TASK_STATUS: 'todo',
  PAGE_SIZE: 20,
  ITEMS_PER_PAGE: 10,
};
