# wnsrtakl - Task Management API

A REST API for managing tasks and projects, built with Express.js.

## Features

- CRUD operations for tasks and projects
- File-based data persistence
- Request validation
- Logging with Winston

## Setup

```bash
npm install
npm run dev
```

## API Endpoints

### Tasks
- `GET /api/tasks` - List all tasks
- `GET /api/tasks/:id` - Get a task by ID
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

### Projects
- `GET /api/projects` - List all projects
- `GET /api/projects/:id` - Get a project by ID
- `POST /api/projects` - Create a new project
- `PUT /api/projects/:id` - Update a project
- `DELETE /api/projects/:id` - Delete a project

### Health
- `GET /api/health` - Health check endpoint

## Scripts

- `npm start` - Start the server
- `npm run dev` - Start with file watching
- `npm run lint` - Run ESLint
- `npm test` - Run tests
