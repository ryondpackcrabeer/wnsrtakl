# wnsrtakl - Task Management API

A RESTful API for managing tasks, users, and projects.

## Features

- User registration and authentication
- Task CRUD operations
- Project management
- File uploads
- Email notifications

## Setup

```bash
npm install
npm run dev
```

## Environment

Copy `.env.example` to `.env` and fill in the required values.

## API Endpoints

### Auth
- POST /api/auth/register
- POST /api/auth/login

### Users
- GET /api/users
- GET /api/users/:id
- PUT /api/users/:id
- DELETE /api/users/:id

### Tasks
- GET /api/tasks
- POST /api/tasks
- GET /api/tasks/:id
- PUT /api/tasks/:id
- DELETE /api/tasks/:id

### Projects
- GET /api/projects
- POST /api/projects
- GET /api/projects/:id

### Admin
- GET /api/admin/debug
- GET /api/admin/stats
