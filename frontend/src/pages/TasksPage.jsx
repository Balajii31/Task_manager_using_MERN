import React, { useState, useEffect, useCallback } from 'react';
import TaskForm from '../components/TaskForm';
import TaskCard from '../components/TaskCard';
import * as api from '../api/taskApi';
import './TasksPage.css';

const FILTERS = ['all', 'pending', 'in-progress', 'completed'];

const TasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.fetchTasks();
      setTasks(data.data);
    } catch {
      setError('Failed to load tasks. Is the backend running?');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleCreate = async (formData) => {
    const { data } = await api.createTask(formData);
    setTasks((prev) => [data.data, ...prev]);
  };

  const handleUpdate = async (id, formData) => {
    const { data } = await api.updateTask(id, formData);
    setTasks((prev) => prev.map((t) => (t._id === id ? data.data : t)));
  };

  const handleDelete = async (id) => {
    await api.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t._id !== id));
  };

  const filtered = filter === 'all' ? tasks : tasks.filter((t) => t.status === filter);
  const counts = {
    all: tasks.length,
    pending: tasks.filter((t) => t.status === 'pending').length,
    'in-progress': tasks.filter((t) => t.status === 'in-progress').length,
    completed: tasks.filter((t) => t.status === 'completed').length,
  };

  return (
    <div className="page-wrapper">
      <header className="page-header">
        <div className="header-glow" />
        <h1 className="page-title">
          <span className="title-icon">✅</span> Task Manager
        </h1>
        <p className="page-subtitle">Stay organized. Get things done.</p>
      </header>

      <main className="page-content">
        <TaskForm onSubmit={handleCreate} />

        <div className="filter-bar">
          {FILTERS.map((f) => (
            <button
              key={f}
              id={`filter-${f}`}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
              <span className="filter-count">{counts[f]}</span>
            </button>
          ))}
        </div>

        {error && (
          <div className="page-error" id="error-banner">
            ⚠️ {error}
            <button onClick={loadTasks} className="retry-btn">Retry</button>
          </div>
        )}

        {loading ? (
          <div className="skeleton-grid">
            {[1, 2, 3].map((n) => <div key={n} className="skeleton-card" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state" id="empty-state">
            <div className="empty-icon">📋</div>
            <p className="empty-text">
              {filter === 'all' ? 'No tasks yet. Create your first one above!' : `No ${filter} tasks.`}
            </p>
          </div>
        ) : (
          <div className="task-grid" id="task-list">
            {filtered.map((task) => (
              <TaskCard key={task._id} task={task} onUpdate={handleUpdate} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default TasksPage;
