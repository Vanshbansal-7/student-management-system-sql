# Student Management System

A lightweight full-stack CRUD web application for managing student records and departments, built with **Node.js**, **Express 5**, **SQLite**, and **vanilla JavaScript**.

## Features

- **Dashboard Stats** — View total student counts and department data.
- **Full CRUD** — List, view, add, edit, and delete student records.
- **Search & Filter** — Quickly filter students from the responsive UI.
- **REST API** — Clean Express 5 endpoints backed by SQLite3.

## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Backend:** Node.js, Express 5 (`express`, `cors`)
- **Database:** SQLite (`sqlite3`)

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health check |
| `GET` | `/api/students` | List students |
| `GET` | `/api/students/:id` | Get a single student by ID |
| `POST` | `/api/students` | Create a new student |
| `PUT` | `/api/students/:id` | Update an existing student |
| `DELETE` | `/api/students/:id` | Delete a student |
| `GET` | `/api/departments` | List departments |
| `GET` | `/api/stats` | Retrieve summary statistics |

## Installation & Usage

1. Clone the repository:
   ```bash
   git clone https://github.com/Vanshbansal-7/student-management-system-sql.git
   cd student-management-system-sql
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
   *(or `node server.js`)*
4. Open `http://localhost:3000` in your browser.

## Future Improvements

- Add admin authentication
- Implement pagination for large student lists
- Export student records to CSV/Excel
