# React CRUD Application - Code Examples & Patterns

## 1. COMPONENT-BASED ARCHITECTURE

### Basic Component Structure
```javascript
// Functional component with props
function TaskCard({ task, onEdit, onDelete }) {
  return (
    <div className="card">
      <h3>{task.title}</h3>
      <button onClick={() => onEdit(task)}>Edit</button>
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </div>
  );
}
```

### Props Validation Pattern
```javascript
// Props destructuring with defaults
function TaskCard({ 
  task = {},                      // Default empty object
  onEdit = () => {},              // Default no-op function
  onDelete = () => {},            // Default no-op function
  onToggleComplete = () => {}     // Default no-op function
}) {
  // Component body
}
```

---

## 2. STATE MANAGEMENT PATTERNS

### Multiple State Variables
```javascript
const [tasks, setTasks] = useState([]);           // Array state
const [currentPage, setCurrentPage] = useState('tasks');  // String state
const [isModalOpen, setIsModalOpen] = useState(false);    // Boolean state
const [editingTask, setEditingTask] = useState(null);     // Object/null state
const [filter, setFilter] = useState('all');      // String state
```

### State Update Patterns

**Adding Item:**
```javascript
setTasks(prev => [newTask, ...prev]);  // Add to beginning
setTasks(prev => [...prev, newTask]);  // Add to end
```

**Updating Item:**
```javascript
setTasks(prev =>
  prev.map(t =>
    t.id === taskId ? { ...t, ...updates } : t  // Spread operator for immutability
  )
);
```

**Removing Item:**
```javascript
setTasks(prev => prev.filter(t => t.id !== taskId));
```

**Toggling Property:**
```javascript
setTasks(prev =>
  prev.map(t =>
    t.id === taskId
      ? { ...t, status: t.status === 'completed' ? 'pending' : 'completed' }
      : t
  )
);
```

---

## 3. HOOKS PATTERNS

### useState - Managing State
```javascript
// Simple state
const [count, setCount] = useState(0);

// Complex state
const [formData, setFormData] = useState({
  title: '',
  description: '',
  priority: 'medium',
  status: 'pending'
});

// Function to update nested state
const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData(prev => ({ ...prev, [name]: value }));
};
```

### useCallback - Memoized Functions
```javascript
// Without useCallback (creates new function on every render)
const handleAdd = () => {
  setEditingTask(null);
  setIsModalOpen(true);
};

// With useCallback (reuses same function reference)
const handleAddTask = useCallback(() => {
  setEditingTask(null);
  setIsModalOpen(true);
}, []);  // No dependencies - function created once

// With dependencies
const handleSaveTask = useCallback((taskData) => {
  if (editingTask) {
    // Update existing
    setTasks(prev =>
      prev.map(t => t.id === editingTask.id ? { ...taskData, id: t.id } : t)
    );
  } else {
    // Create new
    setTasks(prev => [{ ...taskData, id: generateId() }, ...prev]);
  }
}, [editingTask]);  // Recreate when editingTask changes
```

### useMemo - Memoized Values
```javascript
// Without useMemo (recalculates on every render)
const filteredTasks = tasks.filter(task => 
  filter === 'all' || task.status === filter
);

// With useMemo (only recalculates when dependencies change)
const filteredTasks = useMemo(() => {
  return tasks.filter(task => {
    if (filter === 'completed') return task.status === 'completed';
    if (filter === 'pending') return task.status === 'pending';
    if (filter === 'in-progress') return task.status === 'in-progress';
    return true;  // all
  });
}, [tasks, filter]);  // Recreate only when tasks or filter changes
```

---

## 4. FORM HANDLING PATTERNS

### Controlled Form Component
```javascript
function TaskFormModal({ task, onSave, onClose }) {
  // Initialize state based on prop
  const [formData, setFormData] = useState(
    task || { 
      title: '', 
      description: '', 
      priority: 'medium', 
      status: 'pending' 
    }
  );

  // Controlled input - value comes from state
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.title.trim()) {  // Validation
      onSave(formData);
      onClose();
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="title"
        value={formData.title}           // Controlled value
        onChange={handleChange}          // Update state
        placeholder="Enter task title"
      />
      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
      />
      <select
        name="priority"
        value={formData.priority}
        onChange={handleChange}
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
    </form>
  );
}
```

---

## 5. CONDITIONAL RENDERING PATTERNS

### Ternary Operator
```javascript
{isModalOpen && <TaskFormModal onClose={() => setIsModalOpen(false)} />}

{filteredTasks.length === 0 ? (
  <div className="empty-state">No tasks yet</div>
) : (
  <div className="tasks-grid">
    {filteredTasks.map(task => <TaskCard key={task.id} task={task} />)}
  </div>
)}
```

### Logical AND Operator
```javascript
{task.status === 'completed' && (
  <span className="badge">✓ Completed</span>
)}

{task.description && (
  <p className="description">{task.description}</p>
)}
```

### Switch Pattern
```javascript
const getPriorityColor = (priority) => {
  switch (priority) {
    case 'high':
      return 'var(--danger)';
    case 'medium':
      return 'var(--warning)';
    case 'low':
      return 'var(--success)';
    default:
      return 'var(--neutral)';
  }
};
```

---

## 6. LIST RENDERING PATTERNS

### Mapping with Key
```javascript
{tasks.map(task => (
  <TaskCard
    key={task.id}              // Unique identifier (not index!)
    task={task}
    onEdit={handleEditTask}
  />
))}
```

### Filtered & Mapped
```javascript
{tasks
  .filter(task => task.status === 'completed')
  .map(task => <TaskCard key={task.id} task={task} />)
}
```

### Filter Count Display
```javascript
<button>
  All ({tasks.length})
</button>
<button>
  Completed ({tasks.filter(t => t.status === 'completed').length})
</button>
```

---

## 7. EVENT HANDLING PATTERNS

### Basic Click Handler
```javascript
<button onClick={() => handleAddTask()}>Add Task</button>
```

### Form Submission
```javascript
<form onSubmit={handleSubmit}>
  {/* form fields */}
</form>

const handleSubmit = (e) => {
  e.preventDefault();  // Prevent page reload
  // Handle form data
};
```

### Event Object Usage
```javascript
<input onChange={(e) => {
  const { name, value } = e.target;  // Destructure target
  console.log(`${name}: ${value}`);
}}>
```

### Preventing Default
```javascript
<a href="#" onClick={(e) => {
  e.preventDefault();  // Prevent navigation
  handleModalClose();
}}>
  Close
</a>
```

---

## 8. STYLING PATTERNS

### CSS-in-JS Embedded Styles
```javascript
const styles = `
  .card {
    background: white;
    padding: 1.5rem;
    border-radius: 0.75rem;
    box-shadow: 0 1px 3px rgba(0,0,0,0.08);
  }

  .card:hover {
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  }
`;

// Usage
<style>{styles}</style>
```

### CSS Variables for Theming
```css
:root {
  --primary: #0f172a;
  --accent: #3b82f6;
  --success: #10b981;
}

/* Usage */
.button {
  background-color: var(--accent);
  color: var(--primary);
}
```

### Conditional Classes
```javascript
<div className={`task-badge ${getPriorityBadge()}`}>
  {task.priority}
</div>

const getPriorityBadge = () => {
  const badges = {
    high: 'badge-high',
    medium: 'badge-medium',
    low: 'badge-low',
  };
  return badges[task.priority] || 'badge-medium';
};
```

### Inline Conditional Styles
```javascript
<div style={{
  color: task.status === 'completed' ? 'green' : 'red',
  opacity: task.status === 'completed' ? 0.6 : 1
}}>
  {task.title}
</div>
```

---

## 9. PERFORMANCE OPTIMIZATION PATTERNS

### Memoized Selector Function
```javascript
const getStats = useMemo(() => {
  return {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'completed').length,
    pending: tasks.filter(t => t.status === 'pending').length,
    highPriority: tasks.filter(t => t.priority === 'high').length,
  };
}, [tasks]);  // Only recalculate when tasks changes
```

### Event Handler Stabilization
```javascript
// Without useCallback - new function every render
const handleDelete = (id) => {
  setTasks(prev => prev.filter(t => t.id !== id));
};

// With useCallback - stable reference
const handleDelete = useCallback((id) => {
  setTasks(prev => prev.filter(t => t.id !== id));
}, []);  // No dependencies = stable forever
```

---

## 10. MODAL PATTERN

### Modal with Overlay
```javascript
function TaskFormModal({ task, onSave, onClose }) {
  return (
    // Overlay with close handler
    <div className="modal-overlay" onClick={onClose}>
      {/* Modal with stopPropagation to prevent overlay click */}
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {/* Modal content */}
      </div>
    </div>
  );
}

// Usage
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
```

---

## 11. ROUTING PATTERN (Client-Side)

### Simple State-Based Routing
```javascript
const [currentPage, setCurrentPage] = useState('tasks');

// Render based on state
{currentPage === 'tasks' ? (
  <TasksView {...props} />
) : (
  <StatsView {...props} />
)}

// Navigation buttons
<button onClick={() => setCurrentPage('tasks')}>Tasks</button>
<button onClick={() => setCurrentPage('stats')}>Dashboard</button>
```

### Active Route Styling
```javascript
<button
  className={`nav-link ${currentPage === 'tasks' ? 'active' : ''}`}
  onClick={() => setCurrentPage('tasks')}
>
  Tasks
</button>
```

---

## 12. COMPOSITION PATTERN

### Container/Presenter Pattern
```javascript
// Container (smart) - handles state and logic
function TasksContainer() {
  const [tasks, setTasks] = useState([]);
  
  const handleAddTask = (task) => setTasks(prev => [...prev, task]);

  return (
    <TasksView
      tasks={tasks}
      onAddTask={handleAddTask}
    />
  );
}

// Presenter (dumb) - just displays
function TasksView({ tasks, onAddTask }) {
  return (
    <div>
      {tasks.map(task => <TaskCard task={task} />)}
    </div>
  );
}
```

---

## 13. DATA TRANSFORMATION PATTERNS

### Generating IDs
```javascript
// Simple max + 1
const newId = Math.max(0, ...tasks.map(t => t.id)) + 1;

// With UUID library
import { v4 as uuidv4 } from 'uuid';
const newId = uuidv4();

// Timestamp
const newId = Date.now();
```

### Object Spreading
```javascript
// Immutable update
const updatedTask = { ...oldTask, title: 'New Title' };

// Merging with defaults
const newTask = {
  id: generateId(),
  ...taskData
};
```

---

## 14. COMMON PATTERNS SUMMARY

| Pattern | When to Use | Example |
|---------|-----------|---------|
| `useState` | Simple state values | `const [count, setCount] = useState(0)` |
| `useCallback` | Pass callbacks to children | `handleEdit = useCallback(...)` |
| `useMemo` | Expensive computations | `filteredTasks = useMemo(...)` |
| `.filter()` | Conditional rendering | `tasks.filter(t => t.status === 'done')` |
| `.map()` | List rendering | `tasks.map(t => <TaskCard {...t} />)` |
| Ternary `?:` | Conditional rendering | `{isReady ? <Ready /> : <Loading />}` |
| `&&` operator | Show/hide element | `{isAdmin && <AdminPanel />}` |
| Spread `...` | Immutable updates | `{...task, title: 'New'}` |
| `.map().filter()` | Filter and render | `tasks.filter(...).map(...)` |

---

## Quick Reference

### Import Hooks
```javascript
import React, { useState, useCallback, useMemo } from 'react';
```

### Component Template
```javascript
function MyComponent({ prop1, prop2, onAction }) {
  const [state, setState] = useState(initialValue);
  
  const handler = useCallback(() => {
    // Handle action
  }, [dependencies]);

  const computed = useMemo(() => {
    return expensiveComputation(state);
  }, [state]);

  return (
    <div>
      {/* JSX */}
    </div>
  );
}
```

---

This covers the essential patterns used throughout the React CRUD application!
