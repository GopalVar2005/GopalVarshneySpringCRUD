# Student CRUD Application

A full-stack Student Management System built with **Spring Boot (JDBC + PostgreSQL)** backend and **React (Vite)** frontend.

## Tech Stack

| Layer    | Technology                     |
|----------|--------------------------------|
| Backend  | Spring Boot, Spring JDBC       |
| Database | PostgreSQL                     |
| Frontend | React (Vite)                   |
| Language | Java 21, JavaScript            |

## Features

- Add a new student
- View all students
- Update student details
- Delete a student

## Project Structure

```
├── src/                        # Spring Boot backend
│   └── main/java/.../
│       ├── model/              # Student entity
│       ├── repository/         # JDBC queries (JdbcTemplate)
│       ├── service/            # Business logic
│       └── controller/         # REST API endpoints
├── frontend/                   # React frontend (Vite)
│   └── src/
│       ├── components/         # StudentForm, StudentList
│       ├── services/           # API calls (fetch)
│       ├── App.jsx             # Main component
│       └── App.css             # Styling
├── pom.xml                     # Maven dependencies
└── README.md
```

## API Endpoints

| Method | URL               | Description         |
|--------|-------------------|---------------------|
| POST   | `/students`       | Create a student    |
| GET    | `/students`       | Get all students    |
| GET    | `/students/{id}`  | Get student by ID   |
| PUT    | `/students/{id}`  | Update a student    |
| DELETE | `/students/{id}`  | Delete a student    |

## Prerequisites

- Java 21
- Maven
- PostgreSQL
- Node.js and npm

## Database Setup

Create the database and table in PostgreSQL:

```sql
CREATE DATABASE student_db;

\c student_db

CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100),
    course VARCHAR(100)
);
```

## How to Run

### Backend (Terminal 1)

```bash
./mvnw spring-boot:run
```

Backend starts on `http://localhost:8080`

### Frontend (Terminal 2)

```bash
cd frontend
npm install
npm run dev
```

Frontend starts on `http://localhost:3000`

## Configuration

Database connection is configured in `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/student_db
spring.datasource.username=your_username
spring.datasource.password=your_password
spring.datasource.driver-class-name=org.postgresql.Driver
```
