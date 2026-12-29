# Student Management System (SQL)

> A lightweight full-stack **CRUD web application** for managing student records and departments — built with **Node.js**, **Express 5**, **SQLite3**, and **vanilla JavaScript**.

---

## Project Overview

Built as a 3rd-year engineering project to demonstrate clean full-stack fundamentals without heavy frontend frameworks. A responsive HTML/CSS/JS client communicates with an Express 5 REST API backed by a local SQLite database.

---

## Key Features

- **Summary Dashboard** — Live student counts and department stats (`GET /api/stats`, `GET /api/departments`).
- **Full CRUD Management** — List, inspect, create, update, and delete student records.
- **Fast Search & Filtering** — Filter students directly from the UI.
- **Health Endpoint** — Built-in API health check (`GET /api/health`).
- **Responsive UI** — Clean layout for both desktop and mobile screens.

---

## Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript |
| **Backend** | Node.js, Express 5 (`express`, `cors`) |
| **Database** | SQLite (`sqlite3`) |

---

## Architecture & Request Flow

```mermaid
flowchart LR
    UI["Browser UI<br/>(public/index.html, app.js, style.css)"] -->|Fetch JSON| API["Express 5 REST API<br/>(server.js)"]
    API --> DBModule["Database Layer<br/>(database.js)"]
    DBModule --> SQLite[("SQLite3 Database<br/>(database.sqlite)")]
```

### API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health check |
| `GET` | `/api/students` | List all students |
| `GET` | `/api/students/:id` | Get a student by ID |
| `POST` | `/api/students` | Create a new student |
| `PUT` | `/api/students/:id` | Update an existing student |
| `DELETE` | `/api/students/:id` | Delete a student |
| `GET` | `/api/departments` | List departments |
| `GET` | `/api/stats` | Retrieve summary statistics |

---

## Folder Structure

```text
student-management-system-sql/
├── public/
│   ├── index.html      # Main web interface
│   ├── style.css       # Responsive styling
│   └── app.js          # API fetch & UI interactions
├── server.js           # Express 5 server & REST routes
├── database.js         # SQLite3 connection & schema setup
├── package.json        # Dependencies & start script
├── package-lock.json
├── .gitignore          # Ignores node_modules/, database.sqlite, .env
└── README.md
```

---

## Installation & How to Run

1. **Clone the repository**
   ```bash
   git clone https://github.com/Vanshbansal-7/student-management-system-sql.git
   cd student-management-system-sql
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```
   *(or `node server.js`)*

4. **Open in browser**
   Visit `http://localhost:3000`.

### Environment Configuration
No `.env` file is required for basic local usage. The SQLite database file (`database.sqlite`) is generated locally and ignored by `.gitignore`.

---

## Project Status

**Completed** — Functional CRUD backend and responsive web frontend.

## Future Improvements

- Add admin authentication and role-based access
- Add pagination and server-side validation
- Add CSV/Excel export
- Add automated API tests and UI screenshots

## Author

- **Vansh Bansal** — [Portfolio](https://the-backstory-portfolio.vercel.app) | [GitHub](https://github.com/Vanshbansal-7) | [LinkedIn](https://www.linkedin.com/in/vansh-bansal0210)
