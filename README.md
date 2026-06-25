# TaskFlow Lite — Full Stack Task Management Application

TaskFlow Lite is a **full-stack task and project management web application** built for individual users to organize personal projects, track tasks, and monitor progress from a single dashboard.

It provides a lightweight productivity workflow where users can create projects, add tasks under each project, assign status/priority/due dates, and manage all their work in one place instead of relying on scattered notes, chats, or spreadsheets.

---

## ✨ Features

### Authentication

* User signup and login
* JWT-based authentication
* Protected routes for authenticated users
* Persistent login using stored token

### Project Management

* Create personal projects
* View all projects of the logged-in user
* Open project details page
* Delete projects

### Task Management

* Create tasks inside projects
* Edit and delete tasks
* Set task **status**, **priority**, and **due date**
* Organize tasks by workflow stage:

  * **To Do**
  * **In Progress**
  * **Done**

### Dashboard

* Summary cards for:

  * Total Projects
  * Total Tasks
  * Completed Tasks
  * Pending Tasks
* Recent projects overview
* Upcoming tasks sorted by due date

### My Tasks

* View all tasks across all projects in one place
* Track task title, project name, priority, status, and due date

---

## 🧩 Problem Statement

Students, developers, and individual users often manage coding goals, assignments, and mini-projects using scattered notes, spreadsheets, or multiple apps. This makes it difficult to organize work, track deadlines, and monitor progress efficiently.

**TaskFlow Lite** solves this problem by providing a centralized platform where users can:

* create projects
* add and manage tasks under each project
* assign priorities and deadlines
* update task progress through workflow stages
* view pending/completed work from a single dashboard

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Tailwind CSS
* React Router DOM
* Axios

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

### Authentication

* JWT
* bcryptjs

---

## 📁 Project Structure

```bash
taskflow-lite/
├── client/
│   ├── package.json
│   └── src/
│       ├── api/
│       │   ├── axios.js
│       │   ├── authApi.js
│       │   ├── projectApi.js
│       │   └── taskApi.js
│       │
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Sidebar.jsx
│       │   ├── ProtectedRoute.jsx
│       │   ├── ProjectCard.jsx
│       │   ├── TaskCard.jsx
│       │   ├── CreateProjectModal.jsx
│       │   └── CreateTaskModal.jsx
│       │
│       ├── context/
│       │   └── AuthContext.jsx
│       │
│       ├── pages/
│       │   ├── LoginPage.jsx
│       │   ├── SignupPage.jsx
│       │   ├── DashboardPage.jsx
│       │   ├── ProjectsPage.jsx
│       │   ├── ProjectDetailsPage.jsx
│       │   └── MyTasksPage.jsx
│       │
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css
│
├── server/
│   ├── package.json
│   └── src/
│       ├── config/
│       │   └── db.js
│       │
│       ├── controllers/
│       │   ├── authController.js
│       │   ├── projectController.js
│       │   └── taskController.js
│       │
│       ├── middleware/
│       │   └── authMiddleware.js
│       │
│       ├── models/
│       │   ├── User.js
│       │   ├── Project.js
│       │   └── Task.js
│       │
│       ├── routes/
│       │   ├── authRoutes.js
│       │   ├── projectRoutes.js
│       │   └── taskRoutes.js
│       │
│       ├── app.js
│       └── server.js
│
├── ARCHITECTURE.md
├── QUICKSTART.md
└── README.md
```

---

## 🗂️ Core Modules

## 1. Authentication

Users can securely register, log in, and access protected pages.

### Auth APIs

* `POST /api/auth/register`
* `POST /api/auth/login`
* `GET /api/auth/me`

### User fields

* `name`
* `email`
* `password`

---

## 2. Project Management

Each logged-in user can manage their own projects.

### Project fields

* `title`
* `description`
* `user` (reference to logged-in user)

### Project APIs

* `GET /api/projects`
* `POST /api/projects`
* `GET /api/projects/:id`
* `DELETE /api/projects/:id`

---

## 3. Task Management

Each project can contain multiple tasks.

### Task fields

* `title`
* `description`
* `status`
* `priority`
* `dueDate`
* `project`
* `user`

### Allowed task status

* `todo`
* `inprogress`
* `done`

### Allowed task priority

* `low`
* `medium`
* `high`

### Task APIs

* `GET /api/tasks/project/:projectId`
* `POST /api/tasks`
* `PUT /api/tasks/:id`
* `DELETE /api/tasks/:id`
* `PATCH /api/tasks/:id/status`
* `GET /api/tasks/my`

---

## 🖥️ Frontend Pages

### Login Page

* Login form with email and password
* Redirect authenticated users to dashboard

### Signup Page

* Signup form with name, email, and password
* Redirect to dashboard after successful registration

### Dashboard Page

* Stats cards for project/task overview
* Recent projects section
* Upcoming tasks section

### Projects Page

* List all projects of the logged-in user
* Create project modal
* Delete project action
* Open project details page

### Project Details Page

* Display project title and description
* Show tasks grouped into:

  * **To Do**
  * **In Progress**
  * **Done**
* Create task modal
* Edit, delete, and update task status

### My Tasks Page

* Display all tasks across projects
* Show task title, project, status, priority, and due date

---

## 🗃️ Database Models

### User

```js
{
  name: String,
  email: String,
  password: String
}
```

### Project

```js
{
  title: String,
  description: String,
  user: ObjectId
}
```

### Task

```js
{
  title: String,
  description: String,
  status: String,      // todo | inprogress | done
  priority: String,    // low | medium | high
  dueDate: Date,
  project: ObjectId,
  user: ObjectId
}
```

---

## 🚀 Getting Started

## Prerequisites

* Node.js
* MongoDB / MongoDB Atlas

---

## 1) Clone the repository

```bash
git clone <your-repo-url>
cd taskflow-lite
```

---

## 2) Install frontend dependencies

```bash
cd client
npm install
```

---

## 3) Install backend dependencies

```bash
cd ../server
npm install
```

---

## 4) Configure environment variables

Create a `.env` file inside the `server/` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Example:

```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/taskflow-lite
JWT_SECRET=taskflow_lite_secret
```

---

## 5) Start the backend

```bash
cd server
npm run dev
```

---

## 6) Start the frontend

```bash
cd client
npm run dev
```

---

## 7) Open the app

Visit:

```bash
http://localhost:5173
```

> If your Vite port is different, use the port shown in the terminal.

---

## 🔄 Application Flow

1. User signs up or logs in
2. User lands on the dashboard
3. User creates one or more projects
4. User opens a project and adds tasks
5. User updates task status between **To Do**, **In Progress**, and **Done**
6. User tracks overall work through **Dashboard** and **My Tasks**

---

## 📚 Additional Documentation

This repository also includes:

* **`QUICKSTART.md`** → quick setup / run guide
* **`ARCHITECTURE.md`** → project structure and module breakdown

---

## 🔮 Future Improvements

Possible extensions after the base version is complete:

* drag-and-drop task movement
* task filtering by priority/status
* edit project functionality
* dark mode
* search tasks/projects
* deadline reminders

---

## 📄 License

This project is built for learning, practice, and portfolio purposes. You can extend it for personal use or as a base for larger project-management applications.
