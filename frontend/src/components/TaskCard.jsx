import React, { useState } from 'react';
import TaskForm from './TaskForm';
import './TaskCard.css';

const PRIORITY_BADGE = {
  low: { label: 'Low', cls: 'badge-low' },
  medium: { label: 'Medium', cls: 'badge-medium' },
  high: { label: 'High', cls: 'badge-high' },
};

const STATUS_BADGE = {
  pending: { label: '⏳ Pending', cls: 'status-pending' },
  'in-progress': { label: '🔄 In Progress', cls: 'status-inprogress' },
  completed: { label: '✅ Completed', cls: 'status-completed' },
};

const TaskCard = ({ task, onUpdate, onDelete }) => {
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleUpdate = async (formData) => {
    await onUpdate(task._id, formData);
    setEditing(false);
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await onDelete(task._id);
    } catch {
      setDeleting(false);
    }
  };

  const priority = PRIORITY_BADGE[task.priority] || PRIORITY_BADGE.medium;
  const status = STATUS_BADGE[task.status] || STATUS_BADGE.pending;
  const dateStr = new Date(task.createdAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });

  if (editing) {
    return (
      <div className="task-card editing">
        <TaskForm
          initialData={{ title: task.title, description: task.description, status: task.status, priority: task.priority }}
          onSubmit={handleUpdate}
          onCancel={() => setEditing(false)}
        />
      </div>
    );
  }

  return (
    <div className={`task-card ${task.status === 'completed' ? 'card-completed' : ''} ${deleting ? 'card-deleting' : ''}`} id={`task-${task._id}`}>
      <div className="card-header">
        <h3 className="card-title">{task.title}</h3>
        <div className="card-badges">
          <span className={`badge ${priority.cls}`}>{priority.label}</span>
          <span className={`status-badge ${status.cls}`}>{status.label}</span>
        </div>
      </div>

      {task.description && (
        <p className="card-description">{task.description}</p>
      )}

      <div className="card-footer">
        <span className="card-date">📅 {dateStr}</span>
        <div className="card-actions">
          <button
            id={`edit-task-${task._id}`}
            className="action-btn btn-edit"
            onClick={() => setEditing(true)}
            title="Edit task"
          >
            ✏️ Edit
          </button>
          <button
            id={`delete-task-${task._id}`}
            className="action-btn btn-delete"
            onClick={handleDelete}
            disabled={deleting}
            title="Delete task"
          >
            {deleting ? '...' : '🗑️ Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
