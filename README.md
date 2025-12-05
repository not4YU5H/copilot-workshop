# Employee Management System

A full-stack Employee Management System with CRUD operations, built with Node.js, Express, SQLite, and React.

## Features

- ✅ **Create** employees with validation
- ✅ **Read** all employees or filter by department
- ✅ **Update** employee information
- ✅ **Delete** employees with confirmation
- ✅ **Search/Filter** by department
- ✅ RESTful API design
- ✅ Clean, responsive UI
- ✅ Proper error handling
- ✅ Email validation
- ✅ SQLite database

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **SQLite3** - Database
- **CORS** - Cross-origin resource sharing

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **CSS** - Styling

## Project Structure

```
copilot-workshop/
├── backend/
│   ├── models/
│   │   └── Employee.js          # Employee model with CRUD operations
│   ├── routes/
│   │   └── employees.js         # API routes for employees
│   ├── middleware/
│   │   └── errorHandler.js      # Error handling middleware
│   ├── database.js              # Database initialization
│   ├── server.js                # Express server setup
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── EmployeeList.jsx     # Main employee list view
│   │   │   ├── EmployeeList.css
│   │   │   ├── EmployeeForm.jsx     # Add/Edit employee form
│   │   │   └── EmployeeForm.css
│   │   ├── services/
│   │   │   └── employeeService.js   # API integration
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

The backend API will be running at `http://localhost:3000`

For development with auto-reload:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be running at `http://localhost:5173`

## API Documentation

### Base URL
```
http://localhost:3000/api
```

### Endpoints

#### Get All Employees
```
GET /api/employees
```
Returns all employees ordered by creation date (newest first).

**Response:**
```json
[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john.doe@example.com",
    "department": "Engineering",
    "role": "Software Engineer",
    "hire_date": "2024-01-15",
    "created_at": "2024-12-05 10:05:35"
  }
]
```

#### Get Employees by Department
```
GET /api/employees?department=Engineering
```
Returns employees filtered by department.

#### Get Employee by ID
```
GET /api/employees/:id
```
Returns a single employee by ID.

**Response:**
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john.doe@example.com",
  "department": "Engineering",
  "role": "Software Engineer",
  "hire_date": "2024-01-15"
}
```

#### Create Employee
```
POST /api/employees
```

**Request Body:**
```json
{
  "name": "Jane Smith",
  "email": "jane.smith@example.com",
  "department": "HR",
  "role": "HR Manager",
  "hire_date": "2024-02-01"
}
```

**Validations:**
- All fields are required
- Email must be in valid format
- Email must be unique

**Response:** `201 Created`
```json
{
  "id": 2,
  "name": "Jane Smith",
  "email": "jane.smith@example.com",
  "department": "HR",
  "role": "HR Manager",
  "hire_date": "2024-02-01"
}
```

#### Update Employee
```
PUT /api/employees/:id
```

**Request Body:**
```json
{
  "name": "Jane Smith",
  "email": "jane.smith@example.com",
  "department": "HR",
  "role": "Senior HR Manager",
  "hire_date": "2024-02-01"
}
```

**Response:** `200 OK`

#### Delete Employee
```
DELETE /api/employees/:id
```

**Response:** `204 No Content`

### Error Responses

#### 400 Bad Request
```json
{
  "error": "All fields are required: name, email, department, role, hire_date"
}
```

#### 404 Not Found
```json
{
  "error": "Employee not found"
}
```

#### 409 Conflict
```json
{
  "error": "Email already exists"
}
```

#### 500 Internal Server Error
```json
{
  "error": "Failed to fetch employees",
  "details": "Error message"
}
```

## Usage

1. **Start both servers** (backend on port 3000, frontend on port 5173)

2. **Open your browser** to `http://localhost:5173`

3. **Add employees** using the "Add Employee" button

4. **Filter by department** using the dropdown filter

5. **Edit employees** by clicking the "Edit" button on any employee row

6. **Delete employees** by clicking the "Delete" button (with confirmation)

## Database Schema

The SQLite database contains a single `employees` table:

```sql
CREATE TABLE employees (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  department TEXT NOT NULL,
  role TEXT NOT NULL,
  hire_date TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## Screenshots

### Empty State
![Empty Employee List](https://github.com/user-attachments/assets/ed142094-95e6-4c92-b3da-007b9c1d6564)

### Add Employee Form
![Add Employee Form](https://github.com/user-attachments/assets/7796ff55-388c-4e87-b486-b078b4f926fd)

### Employee List
![Employee List](https://github.com/user-attachments/assets/e845251d-7acd-4d72-bf91-ec39126f114b)

### Multiple Employees
![Multiple Employees](https://github.com/user-attachments/assets/4c5e5e57-8688-4dd3-8322-35076583520c)

### Department Filter
![Filtered by Department](https://github.com/user-attachments/assets/6281cf01-b50a-4c0c-925c-771cf30b2d46)

## License

MIT
