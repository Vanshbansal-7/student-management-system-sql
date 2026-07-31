const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error connecting to the database:', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        
        // Initialize database tables
        db.serialize(() => {
            // Create Departments table
            db.run(`CREATE TABLE IF NOT EXISTS departments (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL
            )`);

            // Create Students table with Foreign Key
            db.run(`CREATE TABLE IF NOT EXISTS students (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                department_id INTEGER,
                FOREIGN KEY (department_id) REFERENCES departments (id)
            )`);

            // Insert sample departments if none exist
            db.get(`SELECT COUNT(*) as count FROM departments`, (err, row) => {
                if (row && row.count === 0) {
                    const insertDept = db.prepare(`INSERT INTO departments (name) VALUES (?)`);
                    insertDept.run('Computer Science');
                    insertDept.run('Electrical Engineering');
                    insertDept.run('Mechanical Engineering');
                    insertDept.finalize();
                    console.log('Sample departments inserted.');
                    
                    // Insert sample students after departments
                    const insertStudent = db.prepare(`INSERT INTO students (name, email, department_id) VALUES (?, ?, ?)`);
                    insertStudent.run('John Doe', 'john.doe@example.com', 1);
                    insertStudent.run('Jane Smith', 'jane.smith@example.com', 2);
                    insertStudent.run('Mike Johnson', 'mike.j@example.com', 1);
                    insertStudent.finalize();
                    console.log('Sample students inserted.');
                }
            });
        });
    }
});

module.exports = db;
