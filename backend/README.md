# Task Manager Backend

A RESTful API service built with Go for managing tasks.

## Running the Backend

```bash
cd backend
go mod download
go run main.go
```

The server will start on `http://localhost:8080`

## API Endpoints

- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/{id}` - Get a specific task
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/{id}` - Update a task
- `DELETE /api/tasks/{id}` - Delete a task
