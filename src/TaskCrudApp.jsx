import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { Trash2, Plus, Edit2, Check, X, Home, List, Settings } from 'lucide-react';

// ============================================================================
// STYLES & THEME
// ============================================================================
const styles = `
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  :root {
    --primary: #0f172a;
    --accent: #3b82f6;
    --accent-light: #60a5fa;
    --success: #10b981;
    --warning: #f59e0b;
    --danger: #ef4444;
    --neutral-50: #f9fafb;
    --neutral-100: #f3f4f6;
    --neutral-200: #e5e7eb;
    --neutral-300: #d1d5db;
    --neutral-400: #9ca3af;
    --neutral-600: #4b5563;
    --neutral-800: #1f2937;
    --neutral-900: #111827;
  }

  body {
    font-family: 'Segoe UI', 'Trebuchet MS', sans-serif;
    background: linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%);
    color: var(--neutral-900);
    line-height: 1.6;
    min-height: 100vh;
  }

  .app-container {
    min-height: 100vh;
    display: grid;
    grid-template-columns: 280px 1fr;
    grid-template-rows: auto 1fr;
    gap: 0;
  }

  /* ========== NAVIGATION ========== */
  .navbar {
    grid-column: 1 / -1;
    background: linear-gradient(90deg, var(--primary) 0%, #1e293b 100%);
    color: white;
    padding: 1.25rem 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .navbar-brand {
    font-size: 1.5rem;
    font-weight: 700;
    letter-spacing: -0.5px;
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .navbar-nav {
    display: flex;
    gap: 1.5rem;
  }

  .nav-link {
    background: none;
    border: none;
    color: rgba(255,255,255,0.7);
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.95rem;
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    transition: all 0.3s ease;
  }

  .nav-link:hover,
  .nav-link.active {
    background: rgba(255,255,255,0.1);
    color: white;
  }

  /* ========== SIDEBAR ========== */
  .sidebar {
    background: white;
    border-right: 1px solid var(--neutral-200);
    padding: 2rem 1.5rem;
    position: relative;
  }

  .sidebar-section {
    margin-bottom: 2rem;
  }

  .sidebar-title {
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    color: var(--neutral-400);
    margin-bottom: 1rem;
  }

  .sidebar-menu {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .sidebar-item {
    background: none;
    border: none;
    width: 100%;
    text-align: left;
    padding: 0.875rem 1rem;
    border-radius: 0.5rem;
    cursor: pointer;
    color: var(--neutral-700);
    font-size: 0.95rem;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    transition: all 0.3s ease;
    position: relative;
  }

  .sidebar-item:hover {
    background: var(--neutral-100);
    color: var(--accent);
  }

  .sidebar-item.active {
    background: var(--accent);
    color: white;
    font-weight: 600;
  }

  .sidebar-item.active::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    background: var(--accent-light);
    border-radius: 0 3px 3px 0;
  }

  /* ========== MAIN CONTENT ========== */
  .main-content {
    padding: 2.5rem;
    background: linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%);
    overflow-y: auto;
  }

  .page-header {
    margin-bottom: 2.5rem;
    animation: fadeInDown 0.4s ease;
  }

  .page-title {
    font-size: 2rem;
    font-weight: 700;
    color: var(--primary);
    margin-bottom: 0.5rem;
    letter-spacing: -0.5px;
  }

  .page-description {
    font-size: 0.95rem;
    color: var(--neutral-600);
  }

  /* ========== CARDS & CONTAINERS ========== */
  .card {
    background: white;
    border-radius: 0.75rem;
    box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    border: 1px solid var(--neutral-200);
    transition: all 0.3s ease;
  }

  .card:hover {
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    border-color: var(--accent);
  }

  .task-card {
    padding: 1.5rem;
    margin-bottom: 1rem;
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 1.5rem;
    align-items: start;
  }

  .task-content {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .task-title {
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--primary);
    word-break: break-word;
  }

  .task-description {
    font-size: 0.9rem;
    color: var(--neutral-600);
    line-height: 1.5;
  }

  .task-meta {
    display: flex;
    gap: 1rem;
    margin-top: 0.75rem;
    font-size: 0.85rem;
  }

  .task-badge {
    display: inline-block;
    padding: 0.375rem 0.75rem;
    border-radius: 0.375rem;
    font-weight: 500;
    font-size: 0.8rem;
  }

  .badge-high {
    background: rgba(239, 68, 68, 0.1);
    color: var(--danger);
  }

  .badge-medium {
    background: rgba(245, 158, 11, 0.1);
    color: var(--warning);
  }

  .badge-low {
    background: rgba(16, 185, 129, 0.1);
    color: var(--success);
  }

  .badge-completed {
    background: rgba(16, 185, 129, 0.1);
    color: var(--success);
  }

  .task-actions {
    display: flex;
    gap: 0.5rem;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.625rem 1rem;
    border: none;
    border-radius: 0.5rem;
    font-weight: 500;
    font-size: 0.9rem;
    cursor: pointer;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
  }

  .btn-primary {
    background: var(--accent);
    color: white;
  }

  .btn-primary:hover {
    background: var(--accent-light);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
  }

  .btn-secondary {
    background: var(--neutral-100);
    color: var(--primary);
  }

  .btn-secondary:hover {
    background: var(--neutral-200);
  }

  .btn-danger {
    background: rgba(239, 68, 68, 0.1);
    color: var(--danger);
  }

  .btn-danger:hover {
    background: var(--danger);
    color: white;
  }

  .btn-success {
    background: rgba(16, 185, 129, 0.1);
    color: var(--success);
  }

  .btn-success:hover {
    background: var(--success);
    color: white;
  }

  .btn-icon {
    padding: 0.5rem;
    width: 2.5rem;
    height: 2.5rem;
  }

  .btn-lg {
    padding: 0.875rem 1.5rem;
    font-size: 1rem;
  }

  /* ========== FORMS ========== */
  .form-group {
    margin-bottom: 1.25rem;
  }

  .form-label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 600;
    color: var(--primary);
    font-size: 0.95rem;
  }

  .form-input,
  .form-textarea,
  .form-select {
    width: 100%;
    padding: 0.75rem;
    border: 2px solid var(--neutral-200);
    border-radius: 0.5rem;
    font-size: 0.95rem;
    font-family: inherit;
    transition: all 0.3s ease;
  }

  .form-input:focus,
  .form-textarea:focus,
  .form-select:focus {
    outline: none;
    border-color: var(--accent);
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  .form-textarea {
    resize: vertical;
    min-height: 120px;
  }

  /* ========== MODAL ========== */
  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0,0,0,0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    animation: fadeIn 0.3s ease;
  }

  .modal {
    background: white;
    border-radius: 1rem;
    padding: 2rem;
    max-width: 500px;
    width: 90%;
    max-height: 90vh;
    overflow-y: auto;
    box-shadow: 0 20px 25px rgba(0,0,0,0.15);
    animation: slideUp 0.3s ease;
  }

  .modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
    padding-bottom: 1rem;
    border-bottom: 2px solid var(--neutral-100);
  }

  .modal-title {
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--primary);
  }

  .close-btn {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: var(--neutral-400);
    transition: all 0.3s ease;
  }

  .close-btn:hover {
    color: var(--primary);
    transform: rotate(90deg);
  }

  .modal-footer {
    display: flex;
    gap: 1rem;
    margin-top: 2rem;
    padding-top: 1rem;
    border-top: 2px solid var(--neutral-100);
  }

  /* ========== STATES ========== */
  .empty-state {
    text-align: center;
    padding: 4rem 2rem;
    color: var(--neutral-600);
  }

  .empty-icon {
    font-size: 3rem;
    margin-bottom: 1rem;
    opacity: 0.5;
  }

  .empty-title {
    font-size: 1.25rem;
    font-weight: 600;
    color: var(--primary);
    margin-bottom: 0.5rem;
  }

  .empty-text {
    font-size: 0.95rem;
    color: var(--neutral-600);
  }

  /* ========== ANIMATIONS ========== */
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes fadeInDown {
    from {
      opacity: 0;
      transform: translateY(-20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes slideInLeft {
    from {
      opacity: 0;
      transform: translateX(-20px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  .task-card {
    animation: slideInLeft 0.4s ease;
  }

  /* ========== GRID LAYOUTS ========== */
  .tasks-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 1.5rem;
    margin-top: 1.5rem;
  }

  .filters {
    display: flex;
    gap: 1rem;
    margin-bottom: 2rem;
    flex-wrap: wrap;
  }

  .filter-btn {
    padding: 0.625rem 1.25rem;
    border: 2px solid var(--neutral-200);
    background: white;
    border-radius: 0.5rem;
    cursor: pointer;
    font-weight: 500;
    transition: all 0.3s ease;
  }

  .filter-btn:hover,
  .filter-btn.active {
    border-color: var(--accent);
    background: var(--accent);
    color: white;
  }

  /* ========== SCROLLBAR ========== */
  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: var(--neutral-100);
  }

  ::-webkit-scrollbar-thumb {
    background: var(--neutral-300);
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: var(--neutral-400);
  }

  /* ========== RESPONSIVE ========== */
  @media (max-width: 768px) {
    .app-container {
      grid-template-columns: 1fr;
    }

    .sidebar {
      display: none;
    }

    .main-content {
      padding: 1.5rem;
    }

    .page-title {
      font-size: 1.5rem;
    }

    .task-card {
      grid-template-columns: 1fr;
    }

    .navbar {
      padding: 1rem 1.5rem;
    }

    .navbar-brand {
      font-size: 1.25rem;
    }

    .tasks-grid {
      grid-template-columns: 1fr;
    }
  }
`;

// ============================================================================
// COMPONENTS
// ============================================================================

// Task Form Modal Component
function TaskFormModal({ task, onSave, onClose }) {
  const [formData, setFormData] = useState(
    task || { title: '', description: '', priority: 'medium', status: 'pending' }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.title.trim()) {
      onSave(formData);
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{task ? 'Edit Task' : 'New Task'}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Title *</label>
            <input
              type="text"
              name="title"
              className="form-input"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter task title"
              autoFocus
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              name="description"
              className="form-textarea"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter task description"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Priority</label>
            <select
              name="priority"
              className="form-select"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Status</label>
            <select
              name="status"
              className="form-select"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {task ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Task Card Component
function TaskCard({ task, onEdit, onDelete, onToggleComplete }) {
  const getPriorityBadge = () => {
    const badges = {
      high: 'badge-high',
      medium: 'badge-medium',
      low: 'badge-low',
    };
    return badges[task.priority] || 'badge-medium';
  };

  return (
    <div className="card task-card">
      <div className="task-content">
        <h3 className="task-title">{task.title}</h3>
        {task.description && <p className="task-description">{task.description}</p>}
        <div className="task-meta">
          <span className={`task-badge ${getPriorityBadge()}`}>
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority
          </span>
          {task.status === 'completed' && (
            <span className="task-badge badge-completed">✓ Completed</span>
          )}
        </div>
      </div>

      <div className="task-actions">
        {task.status !== 'completed' && (
          <button
            className="btn btn-icon btn-success"
            onClick={() => onToggleComplete(task.id)}
            title="Mark as complete"
          >
            <Check size={18} />
          </button>
        )}
        <button
          className="btn btn-icon btn-secondary"
          onClick={() => onEdit(task)}
          title="Edit task"
        >
          <Edit2 size={18} />
        </button>
        <button
          className="btn btn-icon btn-danger"
          onClick={() => onDelete(task.id)}
          title="Delete task"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}

// Tasks List View Component
function TasksView({ tasks, onEdit, onDelete, onToggleComplete, filter, onFilterChange }) {
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      if (filter === 'completed') return task.status === 'completed';
      if (filter === 'pending') return task.status === 'pending';
      if (filter === 'in-progress') return task.status === 'in-progress';
      return true;
    });
  }, [tasks, filter]);

  return (
    <>
      <div className="filters">
        {['all', 'pending', 'in-progress', 'completed'].map(f => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => onFilterChange(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1).replace('-', ' ')}
            <span style={{ marginLeft: '0.5rem' }}>
              ({tasks.filter(t => f === 'all' || t.status === f).length})
            </span>
          </button>
        ))}
      </div>

      {filteredTasks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <div className="empty-title">No tasks yet</div>
          <p className="empty-text">
            {filter === 'all' ? 'Create your first task to get started' : `No ${filter} tasks`}
          </p>
        </div>
      ) : (
        <div className="tasks-grid">
          {filteredTasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onToggleComplete={onToggleComplete}
            />
          ))}
        </div>
      )}
    </>
  );
}

// Stats Dashboard Component
function StatsView({ tasks }) {
  const stats = useMemo(() => {
    return {
      total: tasks.length,
      completed: tasks.filter(t => t.status === 'completed').length,
      pending: tasks.filter(t => t.status === 'pending').length,
      inProgress: tasks.filter(t => t.status === 'in-progress').length,
      highPriority: tasks.filter(t => t.priority === 'high').length,
    };
  }, [tasks]);

  const StatCard = ({ label, value, color }) => (
    <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
      <div style={{ fontSize: '2rem', fontWeight: 700, color, marginBottom: '0.5rem' }}>
        {value}
      </div>
      <div style={{ fontSize: '0.9rem', color: 'var(--neutral-600)' }}>{label}</div>
    </div>
  );

  return (
    <div className="tasks-grid">
      <StatCard label="Total Tasks" value={stats.total} color="var(--accent)" />
      <StatCard label="Completed" value={stats.completed} color="var(--success)" />
      <StatCard label="In Progress" value={stats.inProgress} color="var(--warning)" />
      <StatCard label="Pending" value={stats.pending} color="var(--neutral-400)" />
      <StatCard label="High Priority" value={stats.highPriority} color="var(--danger)" />
    </div>
  );
}

// Main App Component
export default function TaskCrudApp() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Welcome to Task Manager',
      description: 'This is a fully functional CRUD application built with React.',
      priority: 'high',
      status: 'in-progress',
    },
    {
      id: 2,
      title: 'Learn React Hooks',
      description: 'Study useState, useEffect, and useMemo for state management.',
      priority: 'medium',
      status: 'in-progress',
    },
  ]);

  const [currentPage, setCurrentPage] = useState('tasks');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState('all');

  const handleAddTask = useCallback(() => {
    setEditingTask(null);
    setIsModalOpen(true);
  }, []);

  const handleEditTask = useCallback((task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  }, []);

  const handleSaveTask = useCallback((taskData) => {
    if (editingTask) {
      setTasks(prev =>
        prev.map(t => t.id === editingTask.id ? { ...taskData, id: t.id } : t)
      );
    } else {
      const newTask = {
        ...taskData,
        id: Math.max(0, ...tasks.map(t => t.id)) + 1,
      };
      setTasks(prev => [newTask, ...prev]);
    }
  }, [editingTask, tasks]);

  const handleDeleteTask = useCallback((id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setTasks(prev => prev.filter(t => t.id !== id));
    }
  }, []);

  const handleToggleComplete = useCallback((id) => {
    setTasks(prev =>
      prev.map(t =>
        t.id === id
          ? { ...t, status: t.status === 'completed' ? 'pending' : 'completed' }
          : t
      )
    );
  }, []);

  return (
    <>
      <style>{styles}</style>
      <div className="app-container">
        {/* Navigation */}
        <nav className="navbar">
          <div className="navbar-brand">
            <span>✓</span> TaskFlow
          </div>
          <div className="navbar-nav">
            <button
              className={`nav-link ${currentPage === 'tasks' ? 'active' : ''}`}
              onClick={() => setCurrentPage('tasks')}
            >
              <List size={20} /> Tasks
            </button>
            <button
              className={`nav-link ${currentPage === 'stats' ? 'active' : ''}`}
              onClick={() => setCurrentPage('stats')}
            >
              <Home size={20} /> Dashboard
            </button>
          </div>
        </nav>

        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-section">
            <div className="sidebar-title">Navigation</div>
            <div className="sidebar-menu">
              <button
                className={`sidebar-item ${currentPage === 'tasks' ? 'active' : ''}`}
                onClick={() => setCurrentPage('tasks')}
              >
                <List size={18} /> My Tasks
              </button>
              <button
                className={`sidebar-item ${currentPage === 'stats' ? 'active' : ''}`}
                onClick={() => setCurrentPage('stats')}
              >
                <Home size={18} /> Dashboard
              </button>
            </div>
          </div>

          <div className="sidebar-section">
            <div className="sidebar-title">Quick Actions</div>
            <button className="btn btn-primary btn-lg" onClick={handleAddTask} style={{ width: '100%' }}>
              <Plus size={18} /> New Task
            </button>
          </div>

          <div className="sidebar-section">
            <div className="sidebar-title">Statistics</div>
            <div style={{ display: 'grid', gap: '0.75rem', fontSize: '0.85rem' }}>
              <div style={{ padding: '0.75rem', background: 'var(--neutral-100)', borderRadius: '0.5rem' }}>
                <div style={{ color: 'var(--accent)', fontWeight: 700 }}>{tasks.length}</div>
                <div style={{ color: 'var(--neutral-600)' }}>Total Tasks</div>
              </div>
              <div style={{ padding: '0.75rem', background: 'var(--neutral-100)', borderRadius: '0.5rem' }}>
                <div style={{ color: 'var(--success)', fontWeight: 700 }}>
                  {tasks.filter(t => t.status === 'completed').length}
                </div>
                <div style={{ color: 'var(--neutral-600)' }}>Completed</div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          <div className="page-header">
            {currentPage === 'tasks' ? (
              <>
                <h1 className="page-title">My Tasks</h1>
                <p className="page-description">Manage and track your daily tasks</p>
              </>
            ) : (
              <>
                <h1 className="page-title">Dashboard</h1>
                <p className="page-description">Overview of your task statistics</p>
              </>
            )}
          </div>

          {currentPage === 'tasks' ? (
            <>
              <button className="btn btn-primary btn-lg" onClick={handleAddTask}>
                <Plus size={20} /> New Task
              </button>
              <TasksView
                tasks={tasks}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
                onToggleComplete={handleToggleComplete}
                filter={filter}
                onFilterChange={setFilter}
              />
            </>
          ) : (
            <StatsView tasks={tasks} />
          )}
        </main>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <TaskFormModal
          task={editingTask}
          onSave={handleSaveTask}
          onClose={() => {
            setIsModalOpen(false);
            setEditingTask(null);
          }}
        />
      )}
    </>
  );
}
