# TaskFlow Lite - Code Architecture Improvements

This document describes the architectural improvements made to TaskFlow Lite, inspired by [taskcafe](https://github.com/JordanKnott/taskcafe) patterns and best practices.

## Backend Improvements

### 1. Error Handling (`server/src/utils/errorHandler.js`)

Following taskcafe's structured error handling pattern:

```javascript
// Custom error classes for different scenarios
- AppError: Base error class with status codes and error codes
- ValidationError: For input validation failures
- AuthenticationError: For auth-related failures
- AuthorizationError: For permission-related failures
- NotFoundError: For missing resources
- ConflictError: For resource conflicts

// Consistent error response format
{
  success: false,
  error: {
    message: "...",
    code: "ERROR_CODE",
    statusCode: 400,
    details: { /* field-specific errors */ }
  },
  timestamp: "..."
}
```

**Usage in controllers:**
```javascript
return next(new ValidationError('User registration failed', {
  email: 'Email already exists',
  password: 'Password too weak'
}));
```

### 2. Validation System (`server/src/utils/validators.js`)

Centralized validation following taskcafe patterns:

```javascript
// Pattern definitions
PATTERNS: {
  EMAIL, PASSWORD_MIN_LENGTH, NAME_MIN_LENGTH, 
  VALID_PRIORITIES, VALID_STATUSES, ...
}

// Individual validators
validators.email(value)
validators.password(value)
validators.taskTitle(value)
validators.status(value)

// Schema-based validation
const { isValid, errors } = validate(data, {
  email: validators.email,
  password: validators.password,
  name: [validators.name, additionalValidator]
});
```

### 3. Error Handling Middleware (`server/src/middleware/errorMiddleware.js`)

Global error handler for consistent error responses:

```javascript
// Wraps async route handlers
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Usage in routes
router.post('/tasks', asyncHandler(createTask));
```

### 4. Repository Pattern (`server/src/repositories/index.js`)

Abstraction layer for database operations (inspired by taskcafe):

```javascript
// Separate repository for each model
class UserRepository {
  async findById(userId) { }
  async findByEmail(email) { }
  async create(userData) { }
  async update(userId, updateData) { }
}

class ProjectRepository {
  async findByUser(userId, options) { }
  async findById(projectId) { }
  async create(projectData) { }
}

class TaskRepository {
  async findByProject(projectId, options) { }
  async findByUser(userId, options) { }
  async updateStatus(taskId, status) { }
}

// Usage in controllers
const projectRepository = new ProjectRepository();
const projects = await projectRepository.findByUser(userId);
```

**Benefits:**
- Single responsibility for database operations
- Easy to mock for testing
- Consistent query patterns
- Built-in pagination support

### 5. Enhanced Controllers

Controllers now use repositories and proper error handling:

```javascript
// Before: Direct model access with try-catch
const login = async (req, res) => {
  try {
    const user = await User.findOne({ email });
    // ... manual validation and error handling
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// After: Using repositories and error classes
const login = async (req, res, next) => {
  try {
    const emailError = validators.email(email);
    if (emailError) {
      return next(new ValidationError('Invalid email', { email: emailError }));
    }
    
    const user = await userRepository.findByEmail(email);
    if (!user) {
      return next(new AuthenticationError('Invalid credentials'));
    }
    // ... rest of logic
  } catch (error) {
    next(error);
  }
};
```

---

## Frontend Improvements

### 1. Custom React Hooks (`client/src/hooks/index.js`)

Reusable hooks for common patterns (inspired by taskcafe):

```javascript
// Persistent state management
const [value, setValue] = useLocalStorage('key', defaultValue);

// Async operations with loading/error states
const { data, loading, error, execute } = useAsync(fetchFunction);

// Click outside detection
const ref = useOutsideClick(() => closeMenu());

// Keyboard event handling
useKeyboardEvent('Escape', handleEscape);

// Debounced values
const debouncedSearch = useDebounce(searchValue, 500);

// Boolean toggle
const [isOpen, toggle] = useToggle(false);

// Form state management
const { values, errors, handleChange, handleSubmit } = useForm(
  initialValues,
  onSubmit
);

// Pagination
const { currentPage, currentItems, goToPage } = usePagination(items, 10);

// Async thunk-like operations
const { pending, data, error, execute } = useAsyncThunk(asyncFn);
```

### 2. Validation Utilities (`client/src/utils/validation.js`)

Frontend validation with reusable validators:

```javascript
// Validation patterns and constants
VALIDATION_PATTERNS.EMAIL
TASK_PRIORITIES
TASK_STATUSES

// Pre-built validators
validateEmail(email)
validatePassword(password)
validateTitle(title)
validatePriority(priority)
validateStatus(status)

// Schema-based validation
const errors = validateForm(formValues, {
  email: validateEmail,
  password: validatePassword,
  title: validateTitle
});

// Check for errors
if (hasErrors(errors)) { /* ... */ }
```

### 3. Error Handling (`client/src/utils/errorHandler.js`)

Consistent error handling across the application:

```javascript
// Parse API errors
const error = parseApiError(apiError);
// Returns: { message, code, statusCode, details }

// Get user-friendly messages
const message = getErrorMessage(error);

// Extract field errors from validation responses
const fieldErrors = getFieldErrors(error);

// Handle form errors easily
handleFormError(error, setFieldError);

// Helper class
if (ApiErrorHandler.isValidationError(error)) { }
if (ApiErrorHandler.isAuthError(error)) { }
if (ApiErrorHandler.isNotFoundError(error)) { }
```

### 4. API Service Layer (`client/src/services/apiService.js`)

Organized, singleton-pattern API services:

```javascript
// Base service with common methods
class BaseApiService {
  async get(url, config) { }
  async post(url, data, config) { }
  async put(url, data, config) { }
  async patch(url, data, config) { }
  async delete(url, config) { }
}

// Specialized services
authService.register(userData)
authService.login(credentials)
authService.getMe()

projectService.getAll()
projectService.getById(id)
projectService.create(data)
projectService.update(id, data)
projectService.delete(id)

taskService.getMyTasks()
taskService.getProjectTasks(projectId)
taskService.create(data)
taskService.updateStatus(taskId, status)
```

### 5. Constants File (`client/src/constants/index.js`)

Centralized configuration:

```javascript
// API configuration
API_CONFIG.BASE_URL
API_CONFIG.TIMEOUT

// Routes
ROUTES.HOME, ROUTES.LOGIN, ROUTES.PROJECTS, etc.

// Task configuration
TASK_CONFIG.PRIORITIES
TASK_CONFIG.STATUSES
TASK_CONFIG.PRIORITY_COLORS
TASK_CONFIG.STATUS_COLORS

// Polling intervals for real-time updates
POLLING.PROJECTS
POLLING.TASKS
POLLING.DASHBOARD

// Local storage keys
STORAGE_KEYS.TOKEN
STORAGE_KEYS.USER

// Error codes
ERROR_CODES.VALIDATION_ERROR
ERROR_CODES.UNAUTHENTICATED

// UI configuration
UI_CONFIG.SIDEBAR_WIDTH
UI_CONFIG.NAVBAR_HEIGHT

// Pagination defaults
PAGINATION.DEFAULT_PAGE_SIZE

// Sort and filter options
SORT_OPTIONS
FILTER_OPTIONS
```

### 6. Enhanced Auth Context (`client/src/context/AuthContext.jsx`)

Improved context with better state management:

```javascript
// Additional features
- Loading state while initializing
- Error state for auth failures
- isAuthenticated computed property
- updateUser method for profile changes
- Proper error handling with fallbacks

// Usage
const { user, token, loading, error, isAuthenticated } = useContext(AuthContext);
const { login, logout, updateUser } = useContext(AuthContext);
```

---

## Architecture Benefits

### Type Safety
- Consistent error handling across API and UI
- Validated inputs at multiple layers
- Schema-based validation

### Reusability
- Custom hooks eliminate code duplication
- Service layer separates concerns
- Repository pattern for data access

### Maintainability
- Clear separation of concerns
- Centralized configuration
- Consistent naming and patterns

### Scalability
- Repository pattern easy to extend
- Service layer can be replaced with GraphQL
- Hook-based approach works with any state management

### Testing
- Services can be easily mocked
- Hooks can be tested in isolation
- Repositories abstract database operations

---

## Migration Guide

### Updating Existing Code

1. **Import new services:**
   ```javascript
   // Old
   import { loginUser } from '../api/authApi';
   
   // New
   import { authService } from '../services/apiService';
   ```

2. **Use error handlers:**
   ```javascript
   // Old
   catch (error) {
     setError(error.response?.data?.message);
   }
   
   // New
   catch (error) {
     const message = getErrorMessage(error);
     handleFormError(error, setFieldError);
   }
   ```

3. **Use custom hooks:**
   ```javascript
   // Old
   const [isOpen, setIsOpen] = useState(false);
   const handleToggle = () => setIsOpen(!isOpen);
   
   // New
   const [isOpen, handleToggle] = useToggle();
   ```

---

## Future Improvements

- [ ] GraphQL integration (as taskcafe uses)
- [ ] Real-time subscriptions with WebSockets
- [ ] Advanced caching strategies
- [ ] Offline support
- [ ] Progressive Web App (PWA) features
- [ ] Advanced permissions system
- [ ] Team collaboration features

---

## References

- [taskcafe Repository](https://github.com/JordanKnott/taskcafe)
- [Repository Pattern](https://martinfowler.com/eaaCatalog/repository.html)
- [React Hooks Best Practices](https://react.dev/reference/react)
