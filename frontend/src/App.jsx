import React, { useState, useEffect } from 'react';
import { getTasks, createTask, updateTask, deleteTask } from './api';
import { Check, Trash2, Plus, Calendar } from 'lucide-react';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await getTasks();
      setTasks(data);
    } catch (error) {
      console.error('Error fetching tasks', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      const newTask = await createTask({ title, description });
      setTasks([...tasks, newTask]);
      setTitle('');
      setDescription('');
    } catch (error) {
      console.error('Error creating task', error);
    }
  };

  const handleToggleComplete = async (task) => {
    try {
      const updatedTask = await updateTask(task.id, { completed: !task.completed });
      setTasks(tasks.map((t) => (t.id === task.id ? updatedTask : t)));
    } catch (error) {
      console.error('Error toggling task', error);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      setTasks(tasks.filter((t) => t.id !== id));
    } catch (error) {
      console.error('Error deleting task', error);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <>
      <header className="app-header">
        <h1 className="app-title">Tasks</h1>
        <p className="app-subtitle">Organize your day, beautifully.</p>
      </header>

      <main>
        <form className="task-form" onSubmit={handleCreateTask}>
          <div className="input-group">
            <input
              type="text"
              placeholder="What needs to be done?"
              className="input-field"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <textarea
              placeholder="Add a description... (optional)"
              className="input-field"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="2"
            />
          </div>
          <button type="submit" className="btn-primary" disabled={!title.trim()}>
            <Plus size={20} />
            <span>Add Task</span>
          </button>
        </form>

        <section className="task-list-container">
          {loading ? (
            <div className="loading-container">
              <div className="spinner"></div>
            </div>
          ) : tasks.length === 0 ? (
            <div className="empty-state">
              <p>No tasks yet. Add one above to get started!</p>
            </div>
          ) : (
            tasks.map((task) => (
              <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                <div className="task-checkbox-container">
                  <button
                    className={`check-button ${task.completed ? 'checked' : ''}`}
                    onClick={() => handleToggleComplete(task)}
                    aria-label={`Mark task ${task.title} as ${task.completed ? 'incomplete' : 'complete'}`}
                  >
                    <Check size={14} />
                  </button>
                </div>

                <div className="task-content">
                  <h3 className="task-title">{task.title}</h3>
                  {task.description && <p className="task-description">{task.description}</p>}

                  <div className="task-meta">
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Calendar size={12} />
                      Created: {formatDate(task.createdAt)}
                    </span>
                    {task.updatedAt !== task.createdAt && (
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Calendar size={12} />
                        Updated: {formatDate(task.updatedAt)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="task-actions">
                  <button
                    className="icon-btn delete"
                    onClick={() => handleDeleteTask(task.id)}
                    aria-label={`Delete task ${task.title}`}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))
          )}
        </section>
      </main>
    </>
  );
}

export default App;
