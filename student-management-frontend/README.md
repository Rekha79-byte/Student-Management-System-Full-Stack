# Student Management System – Frontend

## Overview

The Student Management System Frontend is a modern web application developed using **React**, **TypeScript**, and **Vite**. It provides an intuitive user interface for managing students, courses, enrollments, and user authentication. The application communicates with the backend through RESTful APIs and uses JWT authentication to ensure secure access to protected resources.

---

## Features

- User Registration
- User Login with JWT Authentication
- Secure Protected Routes
- Dashboard
- Student Management (Create, Read, Update, Delete)
- Course Management (Create, Read, Update, Delete)
- Enrollment Management (Create, Read, Update, Delete)
- User Profile
- Responsive Material UI Interface
- Form Validation
- Toast Notifications

---

## Technologies Used

- React 19
- TypeScript
- Vite
- Material UI (MUI)
- React Router DOM
- Axios
- React Hook Form
- Yup Validation
- React Toastify
- JWT Authentication

---

## Project Structure

```
src/
│
├── components/
├── pages/
├── services/
├── context/
├── hooks/
├── layouts/
├── types/
├── utils/
├── assets/
├── App.tsx
└── main.tsx
```

---

## Installation

### Clone the repository

```bash
git clone <repository-url>
```

### Navigate to the project

```bash
cd frontend
```

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

The application will be available at:

```
http://localhost:5173
```

---

## Build for Production

```bash
npm run build
```

---

## Preview Production Build

```bash
npm run preview
```

---

## Backend Connection

The frontend communicates with the Spring Boot backend using REST APIs.

Example API Base URL:

```
http://localhost:8080/api
```

Update the API URL inside the Axios configuration if required.

---

## Authentication

The application uses **JSON Web Token (JWT)** authentication.

Workflow:

1. User logs in.
2. Backend validates credentials.
3. JWT token is returned.
4. Token is stored in Local Storage.
5. Protected API requests include the Authorization header.
6. Protected pages are accessible only to authenticated users.

---

## Main Pages

- Login
- Register
- Dashboard
- Students
- Courses
- Enrollments
- Profile

---

## Available Scripts

| Command | Description |
|---------|-------------|
| npm install | Install dependencies |
| npm run dev | Start development server |
| npm run build | Build production version |
| npm run preview | Preview production build |

---

## Dependencies

- React
- TypeScript
- Vite
- Material UI
- Axios
- React Router DOM
- React Hook Form
- Yup
- React Toastify

---

## Future Enhancements

- Attendance Management
- Grade Management
- Teacher Module
- Email Notifications
- Report Generation
- Mobile Responsive Improvements

---

## Author

**Student Management System**

Frontend developed using **React + TypeScript + Vite**.