# Full-Stack Task Management Web Application (Advanced Version)

A full-stack web application to manage project tasks, built with React, Node.js, Express, and MySQL.

## Advanced Features
- **User Authentication:** Secure JWT-based Login and Registration.
- **Private Tasks:** Tasks are securely scoped to the logged-in user.
- **Dashboard Statistics:** Real-time metrics for Total, Pending, and Completed tasks.
- **Advanced List Controls:**
  - Search tasks by title or description.
  - Sort tasks by created date or alphabetical order.
  - Server-side Pagination to handle large datasets efficiently.
- **Dark Mode toggle** with preference saved in local storage.
- **Responsive design** using TailwindCSS v4.
- **Unit Testing** via Jest and Supertest for backend APIs.

## Expected Folder Structure
```
project-root/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── AddTask.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
└── backend/
    ├── __tests__/
    │   └── api.test.js
    ├── config/
    ├── controllers/
    ├── middleware/
    │   └── auth.js
    ├── models/
    ├── routes/
    ├── .env
    ├── package.json
    └── server.js
```

## Setup Steps

### 1. Database Setup
Create a MySQL database named `task_management` (or use your preferred name). *Note: The application will automatically create the `User` and `Task` tables on startup.*

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Update `.env` file with your MySQL credentials and JWT Secret:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=yourpassword
   DB_NAME=task_management
   PORT=5000
   JWT_SECRET=my_super_secret_key_123
   ```
4. Start the server:
   ```bash
   npm start
   ```

### 3. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

### 4. Running Unit Tests
To run the automated API tests in the backend:
```bash
cd backend
npm test
```

## API Documentation

### Authentication
- `POST /auth/register` - Create a new user account.
- `POST /auth/login` - Authenticate and receive a JWT.

### Tasks (Protected by JWT)
- `GET /tasks/stats` - Retrieve aggregate metrics (Total, Pending, Completed).
- `GET /tasks` - Retrieve paginated tasks. Supports query params: `search`, `page`, `limit`, `sortBy`, `order`.
- `POST /tasks` - Create a task.
- `PUT /tasks/:id` - Update a task's status.
- `DELETE /tasks/:id` - Delete a task.
