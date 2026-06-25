# TaskFlow Lite - Quick Start Guide

## ✅ Project Status

Your project is **READY TO RUN** with the new architecture improvements!

## What's Been Updated

### Backend ✅
- ✅ Error handling system with structured responses
- ✅ Validation utilities with schema-based validation
- ✅ Repository pattern for database operations
- ✅ Error and validation middleware
- ✅ Enhanced controllers with proper error handling
- ✅ All routes wrapped with asyncHandler
- ✅ Environment configuration (.env file created)

### Frontend ✅
- ✅ Custom React hooks for common patterns
- ✅ Validation utilities and error handling
- ✅ API service layer with organized services
- ✅ Constants file with centralized configuration
- ✅ Enhanced Auth Context

## Prerequisites

Make sure you have installed:
- **Node.js** (v12 or higher)
- **MongoDB** (local or MongoDB Atlas account)
- **npm** or **yarn**

## Setup Instructions

### 1. Backend Setup

```bash
cd server
npm install
```

**Update `.env` file:**
- Edit `server/.env` and set your MongoDB connection string
- Generate a secure JWT_SECRET
- Set PORT (default: 5000)

**Start MongoDB:**
```bash
# If running locally
mongod

# Or use MongoDB Atlas connection string in .env
```

**Start Backend Server:**
```bash
# Development with auto-reload
npm run dev

# Production
npm start
```

Backend will run on: `http://localhost:5000`

### 2. Frontend Setup

```bash
cd client
npm install
```

**Set API URL (if needed):**
- Update `client/src/api/axios.js` baseURL to match your backend

**Start Frontend:**
```bash
npm start
```

Frontend will run on: `http://localhost:3000`

## Testing the API

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

### Get Current User
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## API Response Format

All API responses follow the new format:

**Success Response:**
```json
{
  "success": true,
  "data": { /* response data */ },
  "message": "Operation successful"
}
```

**Error Response:**
```json
{
  "success": false,
  "error": {
    "message": "Validation failed",
    "code": "VALIDATION_ERROR",
    "statusCode": 400,
    "details": {
      "email": "Invalid email format"
    }
  },
  "timestamp": "2026-06-25T10:30:00.000Z"
}
```

## Frontend - Using New Services

The frontend now has organized API services. To use them:

```javascript
// Import services
import { authService, projectService, taskService } from '../services/apiService';

// Use services
const user = await authService.login({ email, password });
const projects = await projectService.getAll();
const tasks = await taskService.getMyTasks();
```

## Frontend - Using Custom Hooks

```javascript
// Import hooks
import { useLocalStorage, useAsync, useForm, useToggle } from '../hooks';

// Use hooks
const [value, setValue] = useLocalStorage('key', 'default');
const { data, loading } = useAsync(fetchFunction);
const { values, errors, handleSubmit } = useForm(initialValues, onSubmit);
const [isOpen, toggle] = useToggle(false);
```

## Backend - Using Repository Pattern

```javascript
// Use repositories instead of direct model access
const userRepository = new UserRepository();
const user = await userRepository.findById(userId);
const projects = await projectRepository.findByUser(userId);
```

## Troubleshooting

### MongoDB Connection Failed
- Check if MongoDB is running
- Verify MONGO_URI in `.env` is correct
- For MongoDB Atlas, ensure IP whitelist includes your machine

### Port Already in Use
- Change PORT in `.env` to another port (e.g., 5001)
- Or kill the process using the port:
  ```bash
  # macOS/Linux
  lsof -ti:5000 | xargs kill -9
  
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  ```

### Validation Errors Not Showing
- Check browser console for error details
- Look at Network tab in DevTools for full error response
- Validate input against VALIDATION_PATTERNS in `client/src/utils/validation.js`

### CORS Issues
- Frontend and backend must be on different ports
- CORS is enabled in backend with `cors()` middleware
- Update axios baseURL in `client/src/api/axios.js` if needed

## File Structure

```
taskflow-lite/
├── server/
│   ├── src/
│   │   ├── controllers/         (Updated with error handling)
│   │   ├── routes/              (Wrapped with asyncHandler)
│   │   ├── middleware/          (New: error & validation)
│   │   ├── repositories/        (New: data access layer)
│   │   ├── utils/               (New: error & validators)
│   │   ├── models/              (MongoDB models)
│   │   └── config/              (Database config)
│   ├── .env                     (Environment variables)
│   ├── .env.example             (Example env file)
│   └── package.json
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/             (Updated AuthContext)
│   │   ├── hooks/               (New: custom hooks)
│   │   ├── services/            (New: API services)
│   │   ├── utils/               (New: validation & error)
│   │   ├── constants/           (New: config)
│   │   └── api/                 (Old: deprecated, use services)
│   └── package.json
└── ARCHITECTURE.md              (Documentation)
```

## Next Steps

1. ✅ Start MongoDB
2. ✅ Start Backend: `cd server && npm run dev`
3. ✅ Start Frontend: `cd client && npm start`
4. ✅ Open http://localhost:3000
5. ✅ Test login/signup

## Need Help?

- Check [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed architecture docs
- Review error messages in browser console and API responses
- Verify environment variables in `.env`
- Check MongoDB connection string

---

**Happy coding! 🚀**
