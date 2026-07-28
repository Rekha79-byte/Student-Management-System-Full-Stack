# Student Management System — Full Stack

A full-stack web application for managing students, courses, and enrollments, with JWT-based authentication. Built with a **Kotlin / Spring Boot** REST API backend and a **React + TypeScript (Vite)** frontend.

## Tech Stack

**Backend**
- Kotlin + Spring Boot 3.5
- Spring Security with JWT authentication
- Spring Data JPA / Hibernate
- MySQL
- Gradle

**Frontend**
- React 19 + TypeScript
- Vite
- Material UI (MUI)
- React Router
- React Hook Form + Yup validation
- Axios
- Recharts (dashboard charts)

## Features

- User registration and login secured with JWT
- Role-based access (Admin / User)
- Student management — create, view, edit, delete
- Course management — create, view, edit, delete
- Enrollment management — enroll students in courses, view/edit/delete enrollments
- Dashboard with summary statistics and charts
- User profile management
- Toast notifications and protected client-side routes

## Project Structure

```
Student-Management-System-Full-Stack/
├── student-management-system - backend/   # Kotlin Spring Boot API
│   └── src/main/kotlin/com/sms/
│       ├── controller/    # REST endpoints
│       ├── service/       # Business logic
│       ├── repository/    # Spring Data JPA repositories
│       ├── entity/        # JPA entities
│       ├── dto/            # Request/response DTOs
│       ├── mapper/        # Entity <-> DTO mappers
│       ├── security/      # JWT + Spring Security config
│       └── config/        # CORS, password, data init config
├── student-management-frontend/            # React + TypeScript app
│   └── src/
│       ├── pages/          # Route-level pages (auth, students, courses, enrollments, dashboard)
│       ├── components/     # Reusable UI components
│       ├── services/, api/ # API client layer
│       ├── context/        # Auth, theme, toast context providers
│       ├── routes/         # App routing + protected routes
│       └── types/          # Shared TypeScript types
└── studentmanagement.sql                   # MySQL schema dump
```

## Prerequisites

- JDK 17+
- Node.js 18+ and npm
- MySQL 8+

## Getting Started

### 1. Database

Create the database and load the schema:

```bash
mysql -u root -p -e "CREATE DATABASE student_management"
mysql -u root -p student_management < studentmanagement.sql
```

Alternatively, skip the SQL import — Hibernate will create the tables automatically on first run (`ddl-auto=update`).

### 2. Backend

```bash
cd "student-management-system - backend"
```

Configure your database credentials and JWT secret in `src/main/resources/application.properties` (or override via environment variables):

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_management
spring.datasource.username=root
spring.datasource.password=your_password

server.port=8081

jwt.secret=change-this-to-a-long-random-secret
jwt.expiration=86400000
```

> **Note:** Don't commit real database passwords or JWT secrets. Use environment variables or a local, git-ignored properties file in production.

Run the API:

```bash
./gradlew bootRun
```

The API starts on `http://localhost:8081`.

### 3. Frontend

```bash
cd student-management-frontend
npm install
```

Set the API base URL in `.env`:

```
VITE_API_BASE_URL=http://localhost:8081/api
```

Run the dev server:

```bash
npm run dev
```

The app starts on `http://localhost:5173` (Vite default).

## API Overview

All endpoints are prefixed with `/api`. Except for `/api/auth/**`, every endpoint requires a valid JWT (`Authorization: Bearer <token>`).

| Resource        | Endpoints                                                                 |
|-----------------|-----------------------------------------------------------------------------|
| Auth            | `POST /auth/register`, `POST /auth/login`                                  |
| Students        | `GET /students`, `GET /students/{id}`, `POST /students`, `PUT /students/{id}`, `DELETE /students/{id}` |
| Courses         | `GET /courses`, `GET /courses/{id}`, `POST /courses`, `PUT /courses/{id}`, `DELETE /courses/{id}` |
| Enrollments     | `GET /enrollments`, `GET /enrollments/{id}`, `POST /enrollments`, `PUT /enrollments/{id}`, `DELETE /enrollments/{id}` |
| Users           | `GET /users`, `GET /users/{id}`, `POST /users`, `PUT /users/{id}`, `DELETE /users/{id}` |
| Stats           | `GET /stats/dashboard`                                                     |

## Available Scripts (Frontend)

| Command           | Description                       |
|-------------------|------------------------------------|
| `npm run dev`     | Start Vite dev server              |
| `npm run build`   | Type-check and build for production |
| `npm run preview` | Preview the production build       |
| `npm run lint`    | Run ESLint                         |

## Building for Production

**Backend**
```bash
cd "student-management-system - backend"
./gradlew build
java -jar build/libs/*.jar
```

**Frontend**
```bash
cd student-management-frontend
npm run build
```
The production build is output to `dist/`.

## License

Add a license of your choice (e.g. MIT) to this repository.
