# TaskFlow Lite - Full Stack Task Management Application

## Overview

TaskFlow Lite is a full-stack task and project management web application designed to help individual users manage their personal projects and tasks efficiently. The application provides a centralized platform for users to organize their work, track pending and completed tasks, and manage multiple projects seamlessly.

## Features

- **User Authentication**: Users can sign up, log in, and stay logged in using JWT. Protected routes ensure that only authenticated users can access certain features.
- **Project Management**: Users can create, view, and delete their own projects. Each project can have multiple tasks associated with it.
- **Task Management**: Users can create, edit, delete, and manage tasks within projects. Tasks can be assigned statuses, priorities, and due dates.
- **Dashboard**: A user-friendly dashboard displays a summary of total projects, total tasks, completed tasks, and pending tasks, along with recent projects and upcoming tasks.
- **My Tasks Page**: Users can view all their tasks across all projects in one place.

## Tech Stack

- **Frontend**: React.js, Tailwind CSS, React Router DOM, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB, Mongoose
- **Authentication**: JWT, bcryptjs

## Folder Structure

```
taskflow-lite
├── client
│   ├── package.json
│   └── src
│       ├── api
│       │   ├── axios.js
│       │   ├── authApi.js
│       │   ├── projectApi.js
│       │   └── taskApi.js
│       ├── components
│       │   ├── Navbar.jsx
│       │   ├── Sidebar.jsx
│       │   ├── ProtectedRoute.jsx
│       │   ├── ProjectCard.jsx
│       │   ├── TaskCard.jsx
│       │   ├── CreateProjectModal.jsx
│       │   └── CreateTaskModal.jsx
│       ├── context
│       │   └── AuthContext.jsx
│       ├── pages
│       │   ├── LoginPage.jsx
│       │   ├── SignupPage.jsx
│       │   ├── DashboardPage.jsx
│       │   ├── ProjectsPage.jsx
│       │   ├── ProjectDetailsPage.jsx
│       │   └── MyTasksPage.jsx
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css
├── server
│   ├── package.json
│   └── src
│       ├── config
│       │   └── db.js
│       ├── controllers
│       │   ├── authController.js
│       │   ├── projectController.js
│       │   └── taskController.js
│       ├── middleware
│       │   └── authMiddleware.js
│       ├── models
│       │   ├── User.js
│       │   ├── Project.js
│       │   └── Task.js
│       ├── routes
│       │   ├── authRoutes.js
│       │   ├── projectRoutes.js
│       │   └── taskRoutes.js
│       ├── app.js
│       └── server.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- MongoDB

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd taskflow-lite
   ```

2. Install dependencies for the client:
   ```
   cd client
   npm install
   ```

3. Install dependencies for the server:
   ```
   cd server
   npm install
   ```

4. Set up your MongoDB connection string in a `.env` file in the `server` directory:
   ```
   MONGO_URI=<your-mongodb-connection-string>
   ```

5. Start the server:
   ```
   cd server
   npm start
   ```

6. Start the client:
   ```
   cd client
   npm start
   ```

## Usage

- Navigate to the application in your browser.
- Sign up or log in to access the dashboard.
- Create projects and manage tasks as needed.

## License

This project is licensed under the MIT License.