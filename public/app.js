document.addEventListener('DOMContentLoaded', () => {
    const API_URL = '/api';

    // DOM Elements
    const studentsBody = document.getElementById('studentsBody');
    const totalStudentsEl = document.getElementById('totalStudents');
    const searchInput = document.getElementById('searchInput');
    const addBtn = document.getElementById('addBtn');
    
    // Modal Elements
    const modal = document.getElementById('studentModal');
    const closeBtn = document.querySelector('.close-btn');
    const studentForm = document.getElementById('studentForm');
    const modalTitle = document.getElementById('modalTitle');
    const studentIdInput = document.getElementById('studentId');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const departmentSelect = document.getElementById('department');

    // Initialize application
    init();

    function init() {
        loadDepartments();
        loadStudents();
        loadStats();
    }

    // --- Fetch Data ---

    async function loadStudents(search = '') {
        try {
            const response = await fetch(`${API_URL}/students?search=${encodeURIComponent(search)}`);
            const students = await response.json();
            renderStudents(students);
        } catch (error) {
            console.error('Error fetching students:', error);
            alert('Failed to load students.');
        }
    }

    async function loadStats() {
        try {
            const response = await fetch(`${API_URL}/stats`);
            const data = await response.json();
            totalStudentsEl.textContent = data.total_students;
        } catch (error) {
            console.error('Error fetching stats:', error);
        }
    }

    async function loadDepartments() {
        try {
            const response = await fetch(`${API_URL}/departments`);
            const departments = await response.json();
            
            departmentSelect.innerHTML = '<option value="">Select a department...</option>';
            departments.forEach(dept => {
                const option = document.createElement('option');
                option.value = dept.id;
                option.textContent = dept.name;
                departmentSelect.appendChild(option);
            });
        } catch (error) {
            console.error('Error fetching departments:', error);
        }
    }

    // --- Render Data ---

    function renderStudents(students) {
        studentsBody.innerHTML = '';
        
        if (students.length === 0) {
            studentsBody.innerHTML = '<tr><td colspan="5" style="text-align:center;">No students found</td></tr>';
            return;
        }

        students.forEach(student => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.department}</td>
                <td>
                    <button class="btn btn-sm btn-primary edit-btn" data-id="${student.id}">Edit</button>
                    <button class="btn btn-sm btn-danger delete-btn" data-id="${student.id}">Delete</button>
                </td>
            `;
            studentsBody.appendChild(tr);
        });

        // Add event listeners to newly created buttons
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', handleEdit);
        });
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', handleDelete);
        });
    }

    // --- Event Listeners & Handlers ---

    // Search functionality with simple debounce
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            loadStudents(e.target.value);
        }, 300);
    });

    // Open Modal for Add
    addBtn.addEventListener('click', () => {
        modalTitle.textContent = 'Add Student';
        studentForm.reset();
        studentIdInput.value = '';
        modal.style.display = 'block';
    });

    // Close Modal
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // Close Modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Form Submit (Add or Update)
    studentForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const studentData = {
            name: nameInput.value,
            email: emailInput.value,
            department_id: departmentSelect.value
        };
        
        const studentId = studentIdInput.value;
        const method = studentId ? 'PUT' : 'POST';
        const url = studentId ? `${API_URL}/students/${studentId}` : `${API_URL}/students`;

        try {
            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(studentData)
            });

            if (response.ok) {
                modal.style.display = 'none';
                studentForm.reset();
                loadStudents(searchInput.value);
                loadStats();
            } else {
                const errorData = await response.json();
                alert(`Error: ${errorData.error}`);
            }
        } catch (error) {
            console.error('Error saving student:', error);
            alert('An error occurred while saving.');
        }
    });

    // Handle Edit
    async function handleEdit(e) {
        const studentId = e.target.getAttribute('data-id');
        try {
            const response = await fetch(`${API_URL}/students/${studentId}`);
            const student = await response.json();
            
            if (student) {
                studentIdInput.value = student.id;
                nameInput.value = student.name;
                emailInput.value = student.email;
                departmentSelect.value = student.department_id;
                
                modalTitle.textContent = 'Edit Student';
                modal.style.display = 'block';
            }
        } catch (error) {
            console.error('Error fetching student details:', error);
            alert('Failed to load student details.');
        }
    }

    // Handle Delete
    async function handleDelete(e) {
        const studentId = e.target.getAttribute('data-id');
        if (confirm('Are you sure you want to delete this student?')) {
            try {
                const response = await fetch(`${API_URL}/students/${studentId}`, {
                    method: 'DELETE'
                });
                
                if (response.ok) {
                    loadStudents(searchInput.value);
                    loadStats();
                } else {
                    alert('Failed to delete student.');
                }
            } catch (error) {
                console.error('Error deleting student:', error);
                alert('An error occurred while deleting.');
            }
        }
    }
});
