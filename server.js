const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./database'); // Import database

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Basic route to check if server is running
app.get('/api/health', (req, res) => {
    res.json({ status: 'Server is running' });
});

// --- CRUD Routes for Students ---

// Get all students with department name, with optional search query
app.get('/api/students', (req, res) => {
    const searchQuery = req.query.search;
    let sql = `
        SELECT students.id, students.name, students.email, departments.name AS department
        FROM students
        INNER JOIN departments ON students.department_id = departments.id
    `;
    let params = [];

    if (searchQuery) {
        sql += ` WHERE students.name LIKE ? OR students.email LIKE ?`;
        params.push(`%${searchQuery}%`, `%${searchQuery}%`);
    }

    sql += ` ORDER BY students.id DESC`;

    db.all(sql, params, (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// Get a single student by ID
app.get('/api/students/:id', (req, res) => {
    const sql = `
        SELECT students.id, students.name, students.email, students.department_id, departments.name AS department
        FROM students
        INNER JOIN departments ON students.department_id = departments.id
        WHERE students.id = ?
    `;
    db.get(sql, [req.params.id], (err, row) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (!row) {
            return res.status(404).json({ error: 'Student not found' });
        }
        res.json(row);
    });
});

// Add a new student
app.post('/api/students', (req, res) => {
    const { name, email, department_id } = req.body;
    if (!name || !email || !department_id) {
        return res.status(400).json({ error: 'Please provide name, email, and department_id' });
    }
    
    const sql = `INSERT INTO students (name, email, department_id) VALUES (?, ?, ?)`;
    db.run(sql, [name, email, department_id], function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: 'Student added successfully', id: this.lastID });
    });
});

// Update a student
app.put('/api/students/:id', (req, res) => {
    const { name, email, department_id } = req.body;
    if (!name || !email || !department_id) {
        return res.status(400).json({ error: 'Please provide name, email, and department_id' });
    }

    const sql = `UPDATE students SET name = ?, email = ?, department_id = ? WHERE id = ?`;
    db.run(sql, [name, email, department_id, req.params.id], function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: 'Student not found' });
        }
        res.json({ message: 'Student updated successfully' });
    });
});

// Delete a student
app.delete('/api/students/:id', (req, res) => {
    const sql = `DELETE FROM students WHERE id = ?`;
    db.run(sql, [req.params.id], function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: 'Student not found' });
        }
        res.json({ message: 'Student deleted successfully' });
    });
});

// --- Routes for Departments ---

// Get all departments for the dropdown
app.get('/api/departments', (req, res) => {
    const sql = `SELECT * FROM departments ORDER BY name ASC`;
    db.all(sql, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// Get total count for dashboard
app.get('/api/stats', (req, res) => {
    const sql = `SELECT COUNT(*) AS total FROM students`;
    db.get(sql, [], (err, row) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ total_students: row.total });
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
