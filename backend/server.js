const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Routes

// Create a new task
app.post('/tasks', (req, res) => {
    const { title, description, completed } = req.body;

    if (!title) {
        return res.status(400).json({ error: 'Title is required' });
    }

    const isCompleted = completed ? 1 : 0;
    const createdAt = new Date().toISOString();
    const updatedAt = createdAt;

    const sql = `INSERT INTO tasks (title, description, completed, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?)`;
    const params = [title, description, isCompleted, createdAt, updatedAt];

    db.run(sql, params, function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({
            id: this.lastID,
            title,
            description,
            completed: !!isCompleted,
            createdAt,
            updatedAt
        });
    });
});

// Get all tasks
app.get('/tasks', (req, res) => {
    const sql = `SELECT * FROM tasks`;
    db.all(sql, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        // Convert integer boolean back to real boolean
        const tasks = rows.map(row => ({
            ...row,
            completed: !!row.completed
        }));
        res.json(tasks);
    });
});

// Get a single task by id
app.get('/tasks/:id', (req, res) => {
    const { id } = req.params;
    const sql = `SELECT * FROM tasks WHERE id = ?`;

    db.get(sql, [id], (err, row) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (!row) {
            return res.status(404).json({ error: 'Task not found' });
        }
        row.completed = !!row.completed;
        res.json(row);
    });
});

// Update a task
app.put('/tasks/:id', (req, res) => {
    const { id } = req.params;
    const { title, description, completed } = req.body;

    const sqlSelect = `SELECT * FROM tasks WHERE id = ?`;
    db.get(sqlSelect, [id], (err, row) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (!row) {
            return res.status(404).json({ error: 'Task not found' });
        }

        const updatedTitle = title !== undefined ? title : row.title;
        const updatedDescription = description !== undefined ? description : row.description;
        const updatedCompleted = completed !== undefined ? (completed ? 1 : 0) : row.completed;
        const updatedAt = new Date().toISOString();

        const sqlUpdate = `UPDATE tasks SET title = ?, description = ?, completed = ?, updatedAt = ? WHERE id = ?`;
        const params = [updatedTitle, updatedDescription, updatedCompleted, updatedAt, id];

        db.run(sqlUpdate, params, function (err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.json({
                id: Number(id),
                title: updatedTitle,
                description: updatedDescription,
                completed: !!updatedCompleted,
                createdAt: row.createdAt,
                updatedAt
            });
        });
    });
});

// Delete a task
app.delete('/tasks/:id', (req, res) => {
    const { id } = req.params;

    const sql = `DELETE FROM tasks WHERE id = ?`;
    db.run(sql, [id], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: 'Task not found' });
        }
        res.status(204).send();
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
