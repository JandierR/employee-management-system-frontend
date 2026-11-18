# Employee Management System – Frontend

## About the Project

This project is the frontend of an Employee Management System developed using React and TypeScript. It provides a user interface for managing employee records and departments, allowing users to create, view, update, and delete information.

The application communicates with a REST API developed with Java and Spring Boot. A centralized Axios client configured via environment variables handles HTTP requests between the frontend and backend, while Spring Data JPA and MySQL handle data persistence.

## Features

### Employee Management

- View the list of employees retrieved from the backend API.
- Add new employees through a modal form.
- Edit existing employee information directly from the employee table.
- Delete employee records.

### Department Management

- View the list of departments.
- Create new departments using a modal form.
- Edit department names and descriptions.
- Delete department records.

### Additional Features

- **Decoupled API Architecture:** Uses a centralized Axios instance (`axiosClient`) driven by Vite environment variables (`VITE_API_BASE_URL`) to eliminate hardcoded URLs and simplify environment transitions.
- **Navigation:** Sidebar navigation between the Employees and Departments sections.
- **Dynamic Data:** Retrieves employee and department information concurrently from the backend when the application loads.
- **Form Validation:** Performs basic client-side validation to prevent submitting empty fields.
- **State Management:** Uses React hooks with immutable state updates to manage application data and component state.
- **Reusable Components:** Uses reusable components for tables, modal windows, headers, and management sections.

## Technologies

| Technology              | Purpose                                                  |
| ----------------------- | -------------------------------------------------------- |
| JavaScript / TypeScript | Application logic and type definitions                   |
| React 19                | Frontend library                                         |
| Axios                   | Centralized HTTP client and API communication            |
| Tailwind CSS 4          | Styling and layout                                       |
| Material UI Icons       | Interface icons                                          |
| Vite                    | Development server, environment bundling, and build tool |
| ESLint                  | Code linting                                             |

## Application Architecture

The frontend is decoupled from the backend through an environment-based Axios client. All HTTP requests inherit their base URL and default headers from a single configuration module before reaching the Spring Boot REST API.

```text
React + TypeScript
       |
       | Centralized Axios Client (VITE_API_BASE_URL)
       |
       v
Spring Boot REST API
       |
       | Spring Data JPA
       |
       v
    MySQL
```

## Backend Integration

This frontend requires the Employee Management System backend to be running.

### API Configuration

Instead of hardcoding server addresses inside components, the application reads the backend base URL from an environment variable (`VITE_API_BASE_URL`, defaulting to `http://localhost:8080/api` for local development).

The application uses the following relative endpoints against that base URL:

| HTTP Method | Endpoint            | Description              |
| ----------- | ------------------- | ------------------------ |
| GET         | `/employees`        | Retrieve all employees   |
| POST        | `/employees`        | Create an employee       |
| PUT         | `/employees/{id}`   | Update an employee       |
| DELETE      | `/employees/{id}`   | Delete an employee       |
| GET         | `/departments`      | Retrieve all departments |
| POST        | `/departments`      | Create a department      |
| PUT         | `/departments/{id}` | Update a department      |
| DELETE      | `/departments/{id}` | Delete a department      |

**Backend Repository:** [Employee Management System – Backend](https://github.com/JandierR/employee-management-system.git)

## Installation

Follow these steps to run the application locally.

### Prerequisites

- [Node.js](https://nodejs.org/)
- npm
- A running instance of the Employee Management System backend.

### 1. Clone the repository

```bash
git clone https://github.com/JandierR/employee-management-system-frontend.git
```

### 2. Navigate to the project directory

```bash
cd employee-management-system-frontend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory based on `.env.example`:

```bash
cp .env.example .env
```

Ensure the backend API URL is set properly inside `.env`:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

### 5. Start the development server

```bash
npm run dev
```

### 6. Access the application

Open your browser and navigate to:

```text
http://localhost:5173
```

Make sure the backend API is running on port `8080` before using the application.

## Available Scripts

| Command           | Description                                       |
| ----------------- | ------------------------------------------------- |
| `npm run dev`     | Starts the Vite development server                |
| `npm run build`   | Runs TypeScript checks and builds the application |
| `npm run lint`    | Runs ESLint to check the code                     |
| `npm run preview` | Previews the production build locally             |

## Project Structure

```text
employee-management-system-frontend/
│
├── public/
│
├── src/
│   ├── api/
│   │   └── axiosClient.ts
│   │
│   ├── Components/
│   │   ├── DepartmentManagement.tsx
│   │   ├── DepartmentModal.tsx
│   │   ├── DepartmentTable.tsx
│   │   ├── EmployeeManagement.tsx
│   │   ├── EmployeeModal.tsx
│   │   ├── EmployeeTable.tsx
│   │   ├── Header.tsx
│   │   ├── ModalWrapper.tsx
│   │   ├── NoSelected.tsx
│   │   ├── ReusableDashboardTop.tsx
│   │   ├── Sidebar.tsx
│   │   └── TableFooter.tsx
│   │
│   ├── Test/
│   │   └── ConnectionTest.tsx
│   │
│   ├── App.tsx
│   ├── App.css
│   ├── main.tsx
│   ├── style.css
│   └── Types.ts
│
├── .env.example
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Screenshots

### Employee Dashboard

![Employee Dashboard](screenshots/employee-dashboard.png)

### Department Dashboard

![Department Dashboard](screenshots/department-dashboard.png)

### Add Employee

![Add Employee Modal](screenshots/employee-modal.png)

### Add Department

![Add Department Modal](screenshots/department-modal.png)

## Author

**Jandier R.**

[GitHub Profile](https://github.com/JandierR)
